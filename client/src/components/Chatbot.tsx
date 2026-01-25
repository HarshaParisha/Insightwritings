import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { Bot, X, Send, ChevronDown } from "lucide-react";

interface Message {
  id: number;
  type: "bot" | "user";
  text: string;
}

interface QuickQuestion {
  question: string;
  answer: string;
}

const quickQuestions: QuickQuestion[] = [
  {
    question: "How do I submit a manuscript?",
    answer: "To submit a manuscript, click the 'Submit Manuscript' button in the header or visit our Submit page. Fill in your details including title, abstract, author information, and provide either a PDF URL or Google Drive link to your manuscript. No account is required to submit.",
  },
  {
    question: "Is there a publication fee?",
    answer: "No! InsightWritings is completely free. We do not charge any submission fees, processing fees, or publication charges. Our mission is to make academic publishing accessible to everyone.",
  },
  {
    question: "How long does the review process take?",
    answer: "Our editorial team typically reviews manuscripts within 5-7 business days. You will receive an email notification about the status of your submission. Complex manuscripts may take slightly longer.",
  },
  {
    question: "What types of research do you publish?",
    answer: "We publish research across multiple disciplines including Computer Science, Medicine & Health, Environmental Science, Physics, Mathematics, and Social Sciences. Visit our Journals page to see all available journals and their scope.",
  },
  {
    question: "What license do you use?",
    answer: "All articles are published under the Creative Commons Attribution 4.0 International License (CC BY 4.0). Authors retain copyright while allowing maximum dissemination of their work.",
  },
  {
    question: "Do articles get a DOI?",
    answer: "Yes! All accepted and published articles are assigned a Digital Object Identifier (DOI), making them easily citable and discoverable in academic databases.",
  },
  {
    question: "How can I contact the editorial team?",
    answer: "You can reach our editorial team through the Contact page on our website. Fill out the contact form with your inquiry and we'll respond within 2-3 business days.",
  },
  {
    question: "Can I submit to multiple journals?",
    answer: "We recommend submitting to one journal at a time that best fits your research scope. You can find the right journal by browsing our Journals page and reading each journal's description and focus areas.",
  },
];

const welcomeMessage: Message = {
  id: 0,
  type: "bot",
  text: "Hello! Welcome to InsightWritings. I'm here to help you with any questions about our platform. How can I assist you today? You can type your question or select from the common topics below.",
};

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([welcomeMessage]);
  const [inputValue, setInputValue] = useState("");
  const [showQuestions, setShowQuestions] = useState(true);

  const handleQuestionClick = (qa: QuickQuestion) => {
    const userMessage: Message = {
      id: messages.length,
      type: "user",
      text: qa.question,
    };
    const botResponse: Message = {
      id: messages.length + 1,
      type: "bot",
      text: qa.answer,
    };
    setMessages([...messages, userMessage, botResponse]);
    setShowQuestions(false);
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: messages.length,
      type: "user",
      text: inputValue,
    };

    const lowerInput = inputValue.toLowerCase();
    let botResponse: Message;

    const matchedQA = quickQuestions.find(
      (qa) =>
        lowerInput.includes("submit") ||
        lowerInput.includes("manuscript") ||
        lowerInput.includes("fee") ||
        lowerInput.includes("cost") ||
        lowerInput.includes("price") ||
        lowerInput.includes("review") ||
        lowerInput.includes("time") ||
        lowerInput.includes("long") ||
        lowerInput.includes("publish") ||
        lowerInput.includes("journal") ||
        lowerInput.includes("license") ||
        lowerInput.includes("doi") ||
        lowerInput.includes("contact") ||
        lowerInput.includes("help")
    );

    if (lowerInput.includes("submit") || lowerInput.includes("manuscript")) {
      botResponse = {
        id: messages.length + 1,
        type: "bot",
        text: quickQuestions[0].answer,
      };
    } else if (lowerInput.includes("fee") || lowerInput.includes("cost") || lowerInput.includes("price") || lowerInput.includes("pay") || lowerInput.includes("free")) {
      botResponse = {
        id: messages.length + 1,
        type: "bot",
        text: quickQuestions[1].answer,
      };
    } else if (lowerInput.includes("review") || lowerInput.includes("time") || lowerInput.includes("long") || lowerInput.includes("days")) {
      botResponse = {
        id: messages.length + 1,
        type: "bot",
        text: quickQuestions[2].answer,
      };
    } else if (lowerInput.includes("type") || lowerInput.includes("research") || lowerInput.includes("topic") || lowerInput.includes("discipline")) {
      botResponse = {
        id: messages.length + 1,
        type: "bot",
        text: quickQuestions[3].answer,
      };
    } else if (lowerInput.includes("license") || lowerInput.includes("copyright") || lowerInput.includes("cc")) {
      botResponse = {
        id: messages.length + 1,
        type: "bot",
        text: quickQuestions[4].answer,
      };
    } else if (lowerInput.includes("doi") || lowerInput.includes("identifier") || lowerInput.includes("cite")) {
      botResponse = {
        id: messages.length + 1,
        type: "bot",
        text: quickQuestions[5].answer,
      };
    } else if (lowerInput.includes("contact") || lowerInput.includes("email") || lowerInput.includes("reach") || lowerInput.includes("team")) {
      botResponse = {
        id: messages.length + 1,
        type: "bot",
        text: quickQuestions[6].answer,
      };
    } else if (lowerInput.includes("multiple") || lowerInput.includes("journal")) {
      botResponse = {
        id: messages.length + 1,
        type: "bot",
        text: quickQuestions[7].answer,
      };
    } else if (lowerInput.includes("hello") || lowerInput.includes("hi") || lowerInput.includes("hey")) {
      botResponse = {
        id: messages.length + 1,
        type: "bot",
        text: "Hello! How can I help you today? Feel free to ask me about manuscript submission, review process, fees, or anything else about InsightWritings.",
      };
    } else if (lowerInput.includes("thank")) {
      botResponse = {
        id: messages.length + 1,
        type: "bot",
        text: "You're welcome! If you have any other questions, feel free to ask. I'm here to help!",
      };
    } else {
      botResponse = {
        id: messages.length + 1,
        type: "bot",
        text: "I'm not sure I understand that question. You can ask me about manuscript submission, publication fees, review timeline, types of research we publish, licensing, DOI assignment, or how to contact our team. You can also visit our About or Contact pages for more information.",
      };
    }

    setMessages([...messages, userMessage, botResponse]);
    setInputValue("");
    setShowQuestions(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setMessages([welcomeMessage]);
      setShowQuestions(true);
    }
  };

  return (
    <>
      {isOpen && (
        <Card className="fixed bottom-24 right-4 left-4 sm:left-auto sm:right-6 w-auto sm:w-96 h-[70vh] sm:h-[500px] max-h-[500px] flex flex-col z-[9998] shadow-2xl border-2" data-testid="chatbot-window">
          <div className="flex items-center justify-between p-4 border-b bg-primary text-primary-foreground rounded-t-lg">
            <div className="flex items-center gap-2">
              <Bot className="h-5 w-5" />
              <span className="font-semibold">InsightWritings Assistant</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-primary-foreground hover:bg-primary-foreground/20"
              onClick={toggleChat}
              data-testid="button-close-chat"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] p-3 rounded-lg text-sm ${
                      message.type === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted"
                    }`}
                    data-testid={`message-${message.type}-${message.id}`}
                  >
                    {message.text}
                  </div>
                </div>
              ))}

              {showQuestions && (
                <div className="space-y-2 pt-2">
                  <p className="text-xs text-muted-foreground font-medium flex items-center gap-1">
                    <ChevronDown className="h-3 w-3" />
                    Common Questions
                  </p>
                  {quickQuestions.slice(0, 5).map((qa, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      className="w-full justify-start text-left h-auto py-2 px-3 text-xs"
                      onClick={() => handleQuestionClick(qa)}
                      data-testid={`button-question-${index}`}
                    >
                      {qa.question}
                    </Button>
                  ))}
                </div>
              )}
            </div>
          </ScrollArea>

          <div className="p-4 border-t">
            <div className="flex gap-2">
              <Input
                placeholder="Type your question..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                className="flex-1"
                data-testid="input-chat-message"
              />
              <Button size="icon" onClick={handleSendMessage} data-testid="button-send-message">
                <Send className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-2 text-center">
              For complex inquiries, please use our Contact page
            </p>
          </div>
        </Card>
      )}

      <button
        className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 h-12 w-12 sm:h-14 sm:w-14 rounded-full shadow-2xl z-[9999] hover:scale-110 transition-transform bg-primary text-primary-foreground flex items-center justify-center cursor-pointer border-0"
        onClick={toggleChat}
        data-testid="button-open-chat"
        style={{ position: 'fixed' }}
      >
        {isOpen ? <X className="h-6 w-6" /> : <Bot className="h-6 w-6" />}
      </button>
    </>
  );
}
