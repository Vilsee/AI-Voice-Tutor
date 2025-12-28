import { useState } from 'react'
import { Box, Button, Typography, Paper } from '@mui/material'
import axios from 'axios'

export default function Voice() {
  const [userText, setUserText] = useState('')
  const [aiText, setAiText] = useState('')
  const [audioUrl, setAudioUrl] = useState('')
  const [listening, setListening] = useState(false)

  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    const recognition = new SpeechRecognition()
    recognition.lang = 'en-US'
    recognition.start()
    setListening(true)

    recognition.onresult = async (event) => {
      const text = event.results[0][0].transcript
      setUserText(text)

      try {
        const response = await axios.post('http://127.0.0.1:8000/ask', {
          text: text,
        })
        setAiText(response.data.text)
        setAudioUrl('http://127.0.0.1:8000/audio')
      } catch (err) {
        console.error(err)
        alert('Backend request failed')
      } finally {
        setListening(false)
      }
    }

    recognition.onend = () => setListening(false)
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: '#f5f5f5',
        p: 4,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <Typography variant='h3' gutterBottom>
        AI Voice Tutor
      </Typography>

      <Button
        variant='contained'
        color={listening ? 'secondary' : 'primary'}
        onClick={startListening}
        disabled={listening}
        sx={{ mb: 4 }}
      >
        {listening ? 'Listening...' : 'Start Voice Input'}
      </Button>

      <Paper sx={{ p: 3, mb: 3, width: '100%', maxWidth: 600 }}>
        <Typography variant='h6'>Your Text:</Typography>
        <Typography>{userText}</Typography>
      </Paper>

      <Paper sx={{ p: 3, mb: 3, width: '100%', maxWidth: 600 }}>
        <Typography variant='h6'>AI Response:</Typography>
        <Typography>{aiText}</Typography>
        {audioUrl && (
          <audio src={audioUrl} controls autoPlay style={{ width: '100%', marginTop: '1rem' }} />
        )}
      </Paper>
    </Box>
  )
}
