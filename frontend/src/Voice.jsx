import { useState } from 'react'
import { Box, Button, Typography, Paper, Container, CircularProgress } from '@mui/material'
import axios from 'axios'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeKatex from 'rehype-katex'

export default function Voice() {
  const [userText, setUserText] = useState('')
  const [aiText, setAiText] = useState('')
  const [audioUrl, setAudioUrl] = useState('')
  const [listening, setListening] = useState(false)
  const [loading, setLoading] = useState(false)

  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    const recognition = new SpeechRecognition()
    recognition.lang = 'en-US'
    recognition.start()
    setListening(true)

    recognition.onresult = async (event) => {
      const text = event.results[0][0].transcript
      setUserText(text)
      setLoading(true)

      try {
        const response = await axios.post(
          'http://127.0.0.1:8000/ask',
          { text: text },
          { headers: { 'Content-Type': 'application/json' } }
        )
        setAiText(response.data.text)
        setAudioUrl('http://127.0.0.1:8000/audio')
      } catch (err) {
        console.error(err)
        alert('Backend request failed')
      } finally {
        setListening(false)
        setLoading(false)
      }
    }

    recognition.onend = () => setListening(false)
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: 'linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)',
        py: 6,
        px: 2,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <Typography
        variant='h2'
        sx={{
          fontWeight: 'bold',
          background: 'linear-gradient(to right, #6a11cb, #2575fc)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          mb: 6,
        }}
      >
        AI Voice Tutor
      </Typography>

      <Button
        variant='contained'
        onClick={startListening}
        disabled={listening || loading}
        sx={{
          px: 6,
          py: 1.5,
          mb: 6,
          fontSize: '1.1rem',
          fontWeight: 'bold',
          borderRadius: '12px',
          background:
            listening || loading ? 'grey' : 'linear-gradient(90deg, #6a11cb 0%, #2575fc 100%)',
          boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
          ':hover': {
            background: 'linear-gradient(90deg, #2575fc 0%, #6a11cb 100%)',
          },
        }}
      >
        {listening ? 'Listening...' : loading ? 'Thinking...' : 'Start Voice Input'}
      </Button>

      <Container maxWidth='sm'>
        <Paper
          elevation={6}
          sx={{
            p: 4,
            mb: 4,
            borderRadius: '20px',
            bgcolor: '#ffffff',
            boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
          }}
        >
          <Typography variant='h6' sx={{ mb: 1 }}>
            Your Text:
          </Typography>
          <Typography
            sx={{
              p: 2,
              borderRadius: '10px',
              bgcolor: '#f5f5f5',
              minHeight: '50px',
            }}
          >
            {userText || 'Speak something...'}
          </Typography>
        </Paper>

        <Paper
          elevation={6}
          sx={{
            p: 4,
            mb: 4,
            borderRadius: '20px',
            bgcolor: '#ffffff',
            boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
          }}
        >
          <Typography variant='h6' sx={{ mb: 1 }}>
            AI Response:
          </Typography>
          {loading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
              <CircularProgress />
            </Box>
          ) : (
            <Typography
              sx={{
                p: 2,
                borderRadius: '10px',
                bgcolor: '#f5f5f5',
                minHeight: '80px',
              }}
            >
              <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeKatex]}>
                {aiText || 'AI response will appear here.'}
              </ReactMarkdown>
            </Typography>
          )}
          {audioUrl && (
            <audio
              src={audioUrl}
              controls
              autoPlay
              style={{ width: '100%', marginTop: '1rem', borderRadius: '10px' }}
            />
          )}
        </Paper>
      </Container>
    </Box>
  )
}
