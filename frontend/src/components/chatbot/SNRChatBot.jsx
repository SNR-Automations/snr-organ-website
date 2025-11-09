import { useState, useEffect, useRef } from 'react';
import { X, Send, Minimize2, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';

export const SNRChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      text: "Hi! I'm SNR, your AI assistant. How can I help you today?",
      options: [
        'Tell me about SNR Automations',
        'How can I automate my business?',
        'Tell me about SNR Academy',
        'I want to talk to a human'
      ]
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const responses = {
    'tell me about snr automations': {
      text: "SNR Automations builds AI automation workflows and AI automation SaaS products. We help businesses eliminate repetitive tasks, cut costs by up to 50%, and scale faster with intelligent automation.",
      options: ['View our services', 'Book a consultation', 'Learn more about automation']
    },
    'how can i automate my business': {
      text: "We offer comprehensive automation solutions including:\n\n• Lead capture & qualification\n• Client onboarding\n• 24/7 customer support\n• Marketing automation\n• Payment processing\n• Analytics & reporting\n\nWould you like to book a consultation?",
      options: ['Yes, book consultation', 'Tell me more', 'View pricing']
    },
    'tell me about snr academy': {
      text: "SNR Academy offers a 5-hour live course on AI & Automation every Sunday (10 AM - 3 PM) for just ₹499! You'll learn:\n\n• AI fundamentals\n• Building automation workflows\n• Real-world use cases\n• Hands-on projects\n\nPlus get a certificate and join our VIP WhatsApp community!",
      options: ['Enroll now', 'View course details', 'Ask a question']
    },
    'i want to talk to a human': {
      text: "No problem! You can reach us at:\n\n📧 snrautomations3@gmail.com\n📱 +91 8946084672\n\nOr click below to chat on WhatsApp:",
      options: ['Chat on WhatsApp', 'Schedule a call', 'Send email']
    },
    'view our services': {
      text: "We offer three main services:\n\n1. **Automate Tasks** - AI-powered automation\n2. **All-in-One SaaS** - Complete business platform\n3. **Launchpad Academy** - AI education\n\nWhich would you like to know more about?",
      options: ['Automate Tasks', 'All-in-One SaaS', 'Launchpad Academy']
    },
    'yes, book consultation': {
      text: "Great! Let me redirect you to our consultation booking page. You can choose a time that works for you.",
      options: ['Book now', 'Ask another question']
    }
  };

  const handleSendMessage = (message = inputMessage) => {
    if (!message.trim()) return;

    setMessages(prev => [...prev, { type: 'user', text: message }]);
    setInputMessage('');

    setTimeout(() => {
      const lowerMessage = message.toLowerCase();
      let response = responses[lowerMessage];

      if (!response) {
        Object.keys(responses).forEach(key => {
          if (lowerMessage.includes(key.split(' ')[0])) {
            response = responses[key];
          }
        });
      }

      if (!response) {
        response = {
          text: "I'm not sure about that. Let me connect you with our team for better assistance.",
          options: ['Chat on WhatsApp', 'Send email', 'View services']
        };
      }

      setMessages(prev => [...prev, { type: 'bot', text: response.text, options: response.options }]);
    }, 500);
  };

  const handleOptionClick = (option) => {
    const optionLower = option.toLowerCase();
    
    if (optionLower.includes('whatsapp')) {
      window.open('https://api.whatsapp.com/send?phone=918946084672&text=Hi!%20I%20have%20a%20question%20about%20SNR%20Automations', '_blank');
      return;
    }
    if (optionLower.includes('email')) {
      window.location.href = 'mailto:snrautomations3@gmail.com';
      return;
    }
    if (optionLower.includes('enroll')) {
      window.location.href = '/services/launchpad-academy';
      return;
    }
    if (optionLower.includes('book')) {
      window.location.href = '/launch';
      return;
    }
    if (optionLower.includes('services')) {
      window.location.href = '/services';
      return;
    }
    
    handleSendMessage(option);
  };

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-primary rounded-full shadow-glow flex items-center justify-center hover:scale-110 transition-transform animate-pulse"
        >
          <MessageCircle className="w-8 h-8 text-primary-foreground" />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-6 right-6 z-50 w-96 h-[600px] bg-card border-primary/50 shadow-2xl flex flex-col animate-fade-in">
          {/* Header */}
          <div className="bg-primary p-4 flex items-center justify-between rounded-t-lg">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary-foreground rounded-full flex items-center justify-center">
                <span className="text-primary font-bold">SNR</span>
              </div>
              <div>
                <h3 className="font-semibold text-primary-foreground">SNR Assistant</h3>
                <p className="text-xs text-primary-foreground/80">Always here to help</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(false)}
              className="text-primary-foreground hover:bg-primary-foreground/20"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Messages */}
          <ScrollArea ref={scrollRef} className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((msg, index) => (
                <div key={index} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className="max-w-[80%]">
                    <div
                      className={`p-3 rounded-lg ${
                        msg.type === 'user'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted text-foreground'
                      }`}
                    >
                      <p className="text-sm whitespace-pre-line">{msg.text}</p>
                    </div>
                    {msg.options && (
                      <div className="mt-2 space-y-2">
                        {msg.options.map((option, optIndex) => (
                          <button
                            key={optIndex}
                            onClick={() => handleOptionClick(option)}
                            className="w-full text-left p-2 text-sm border border-primary/30 rounded hover:bg-primary/10 transition-colors"
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>

          {/* Input */}
          <div className="p-4 border-t border-border">
            <div className="flex space-x-2">
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Type your message..."
                className="flex-1 bg-background border-border"
              />
              <Button
                onClick={() => handleSendMessage()}
                className="bg-primary text-primary-foreground hover:bg-primary-glow"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>
      )}
    </>
  );
};
