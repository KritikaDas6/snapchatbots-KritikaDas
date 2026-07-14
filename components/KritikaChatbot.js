import React, { useState, useCallback, useEffect } from "react";
import { GiftedChat } from "react-native-gifted-chat";
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';

const CHATBOT_USER_OBJ = {
  _id: 2,
  name: "MEOWT",
  avatar: "https://loremflickr.com/140/140",
};

const TRIVIA_DATA = [
  { question: "What event is today?", ans: "ping pong" },
  { question: "Who is the best ping pong player?", ans: "Kritika" },
  { question: "Who wouldn't be able to make it out of a car chase?", ans: "Ricardo" },
  { question: "What team is the best in SEA?", ans: "Edward" },
  { question: "Who has a Sun allergy", ans: "Alexis" },
  { question: "Who has the coolest keyboard", ans: "Jade" },
  { question: "Who most likely to scare a bear?", ans: "Sabrina" },
  { question: "Who loves the SF Bay?", ans: "Jae" },
  { question: "Who loves USC?", ans: "Abigail" },
  { question: "Who is a true Calfornian?", ans: "Keziah" },
  { question: "Who doesn't know their Pokemons?", ans: "Jair" },
  { question: "Who is a Scammer?", ans: "Shawn" },
  { question: "Who most likely to adopt a fish and give it gadgets?", ans: "Alex" },
  { question: "Who's most likely to bring their pet to work day ?", ans: "Ryan" },
  { question: "Who's would be in an Optimus Prime movie?", ans: "Alexander" },
  { question: "Who's most likely to find bones in their backyard?", ans: "Vaughn"},
  { question: "Who's going to be walking the 24 miles in 2027?!", ans: "Viola"},
  { question: "Who's most likely going to be in an Horror movie?", ans: "Mellisa"},
  { question: "Who's the GOAT", ans: "Jackie"}
  //viola
  //melissa
  //jassy
];

const WRONG_MEMES = [
  "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM2Zic3BtcXJud3F3cWp2Mms4N3Z6ZHp0ZTR5MTl3Ym95am0wa2lhMiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/hPPx8yk3Bmqys/giphy.gif", // "Wrong" buzzer
  "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExd2k1amt2aTF4cHBtYmpheW9mOTdleXQ2c3p3eTA5c2FxZHVrODVtcCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/jGgC8JjZfLurTJSxQ8/giphy.gif",
  "https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExNXJ2MHgxbmFzOG5mcHJqenkybmQ3aDl2YzN0Nm12cXdxdjh3bHptaSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/lxxOGaDRk4f7R5TkBd/giphy.gif",
  "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExODhpamlwOGEzMzI5NHo3b2p6Z2VqcnppMDhibXp4YW4wb3cwZGRqeiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/Byz7OVPD5Q0lT1fwz2/giphy.gif",
  "https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExNjY2emg4bDY0ZjdwbGZpMGFlM25jbGh5N3Axa3c3c3Fvb3ZzcGQzMyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/bcrOR2stk6tKIxqPOZ/giphy.gif",
  "https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExNjY2emg4bDY0ZjdwbGZpMGFlM25jbGh5N3Axa3c3c3Fvb3ZzcGQzMyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/bcrOR2stk6tKIxqPOZ/giphy.gif",
  "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExajd6MGljdHI2aDZ5Zjl1bG14bnVncGQ4a3F2M2NqeXEycmRkc2RwMiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/qkKtHJPaTg30MV7hB8/giphy.gif",
  "https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHhrbHAwcGY0ZDY5ejBtOGRiOXFlaGI5bTV1eDF3ZWlucTh0M3kyYSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/xL7PDV9frcudO/giphy.gif",
  "https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExeWV0Y2F5bGV0N3hxdDNnMmNkd2w3cXJxdHhwcmxveXMyN3FtcHdtZyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/H5C8CevNMbpBqNqFjl/giphy.gif",
  "https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExbmg4ZW0ybHR1Yzh0ZG40dzE0dGxkNnQzb2d1bzZ1eWx3ZmR2bzhzdyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/1D2PskwZK6KYQBtu1c/giphy.gif"

  
  //   "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbzh0bnd5MmIwbHBiN3FmOHIwbmdscWl2dmZnaTBtMWg1a2FndnYwNyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/R51a8oAH7KwbS/giphy.gif", // Forrest Gump "Stupid is as stupid does"
  //"https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExMnd6bW85MG82c2tvd3Uzdzc1Y29nNjNxa3Q3YzJ0YnhiZTh2dTBoZSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/d2W7eH7uvEZ3bxVS/giphy.gif", // Disappointed look
 // "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExdHh1b2h0dHlsdmQyb3R3MHVpcnl1ZThpbnB1cG9rcmVsbndidXoxdCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/14aUO0QHPNygU0/giphy.gif"  // "No" office meme
];

export default function App() {
  const [messages, setMessages] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(-1);

  useEffect(() => {
    if (messages.length < 1) {
      addBotMessage(
        "Hello, welcome to unhinged but also hinged trivia! Think Wisely! Say 'Yes' when you're ready to play!",
      );
    }
  }, []);

  const addNewMessage = (newMessages) => {
    setMessages((previousMessages) => {
      return GiftedChat.append(previousMessages, newMessages);
    });
  };

const addBotMessage = (text, imageUrl = null ) => {
    if(typeof imageUrl === "string"){
        addNewMessage([
        {
            _id: Math.round(Math.random() * 1000000),
            text: text,
            createdAt: new Date(),
            user: CHATBOT_USER_OBJ,
            ...(imageUrl && { image: imageUrl }), // Only injects the image property if imageUrl exists
        },
        ]);
    }
    else{
        addNewMessage([
        {
            _id: Math.round(Math.random() * 1000000),
            text: text,
            createdAt: new Date(),
            user: CHATBOT_USER_OBJ,
        },
        ]);
    }
  };

  const respondToUser = (userMessages) => {
    const userAnswer = userMessages[0].text.toLowerCase().trim();


    if (currentQuestionIndex === -1) {
      console.log("Recent user msg:", userMessages[0].text);
      if (userAnswer === "yes") {
        addBotMessage("I am da response!");
        setCurrentQuestionIndex(0);
        addBotMessage(TRIVIA_DATA[0].question);
      } else {
        addBotMessage("Say Yes to start!");
      }
      return;
    }


    const currentTrivia = TRIVIA_DATA[currentQuestionIndex];
    const nextIndex = currentQuestionIndex + 1;

    if (userAnswer === currentTrivia.ans.toLowerCase()) {
    
      addBotMessage("Wow Smarty Pants!");

      if (nextIndex < TRIVIA_DATA.length) {
        setCurrentQuestionIndex(nextIndex);
        addBotMessage(TRIVIA_DATA[nextIndex].question);
      } else {
        addBotMessage("Welp, you're done with the unhinged but also hindged trivia!");
        setCurrentQuestionIndex(-1); // Reset game state
      }
    } else {
      // --- WRONG ANSWER FLOW ---
        console.log(chosenMemeUrl);
        const randomMemeIndex = Math.floor(Math.random() * WRONG_MEMES.length);
        const chosenMemeUrl = WRONG_MEMES[randomMemeIndex];
      addBotMessage(" AYO! WRONG! The correct answer was: " + currentTrivia.ans, chosenMemeUrl);
        


      if (nextIndex < TRIVIA_DATA.length) {
        setCurrentQuestionIndex(nextIndex);
        
        const nextQuestionText = TRIVIA_DATA[nextIndex].question;
        setTimeout(() => {
          addBotMessage(nextQuestionText);
        }, 800);
      } else {
        addBotMessage("Welp, that was the last one! You finished the unhinged trivia. 🏁");
        setCurrentQuestionIndex(-1); // Reset game state
      }
    }
  };

  const onSend = useCallback((messages = []) => {
    addNewMessage(messages);
  }, []);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <GiftedChat
          messages={messages}
          onSend={(messages) => {
            onSend(messages);
            setTimeout(() => respondToUser(messages), 1000);
          }}
          user={{
            _id: 1,
            name: "Chilla",
          }}
          renderUsernameOnMessage={true}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

// Workaround to hide an unnessary warning about defaultProps
const error = console.error;
console.error = (...args) => {
  if (/defaultProps/.test(args[0])) return;
  error(...args);
};