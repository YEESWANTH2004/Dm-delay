// import React from 'react'
// import { useState } from 'react'
// import { Textarea } from './ui/textarea'
// import { Input } from './ui/input'
// import { Button } from './ui/button'

// const MessageForm = () => {

//   const [message, setMessage] = useState<string>("");
// const [delay, setDelay] = useState<number>(10);
// const [isSending, setIsSending] = useState<boolean>(false);
// const [timerId, setTimerId] = useState<NodeJS.Timeout | null>(null);
// const [sentMessage, setSentMessage] = useState<string>("");

// const handleSend = () => {
//   setIsSending(true);

//   const id = setTimeout(() => {
//     setSentMessage(message);
//     setMessage("");
//     setIsSending(false);
//   }, delay * 1000);

//   setTimerId(id);
// }

// const handleCancel = () => {
//   if (timerId) clearTimeout(timerId);
//   setIsSending(false);}

//   return (
//     <div className='max-w-md mx-auto p-6 border rounded-lg shadow-sm bg-white space-y-4'>
//       <h2 className='text-2xl font-bold text-gray-800'>Dm Delay Button</h2>
//       <Textarea 
//       placeholder='Type Your Message'
//       value={message}
//       onChange={(e) => setMessage(e.target.value)}
//       />

//       <Input
//       type='number'
//       placeholder='Delay in Seconds'
//       value={delay}
//       onChange={(e) => setDelay(Number(e.target.value))}
//       disabled={isSending}
//       ></Input>

//      {/* { isSending ? ( <Button className='w-full' onClick={handleSend}>
//         Send With Delay
//       </Button>) : (
//          <Button className='w-full' variant="destructive" onClick={handleCancel}>
//         Cancel Sending
//       </Button>
//       )} */}

//       { !isSending ? ( 
//   <Button className='w-full' onClick={handleSend} disabled={isSending || !message.trim()}>
//     Send With Delay
//   </Button>
// ) : (
//   <Button className='w-full' variant="destructive" onClick={handleCancel}>
//     Cancel Sending
//   </Button>
// )}

//       {
//         sentMessage && (<div className='bg-green-100 border rounded p-3 text-green-900'>
//            <p className='font-semibold'>Message Sent:</p>
//            <p>{sentMessage}</p>
//         </div>)
       
//       }
//       </div>
//   )
// }

// export default MessageForm


import React, { useState, useEffect } from 'react';
import { Textarea } from './ui/textarea';
import { Input } from './ui/input';
import { Button } from './ui/button';

const MessageForm = () => {
  // State variables
  const [message, setMessage] = useState<string>('');
  const [delay, setDelay] = useState<number>(10);
  const [isSending, setIsSending] = useState<boolean>(false);
  const [timerId, setTimerId] = useState<NodeJS.Timeout | null>(null);
  const [sentMessage, setSentMessage] = useState<string>('');
  const [countdown, setCountdown] = useState<number>(0);
  const [progress, setProgress] = useState<number>(0);

  // Handle Send
  const handleSend = () => {
    setIsSending(true);
    setCountdown(delay);
    setProgress(0);

    const start = Date.now();
    const end = start + delay * 1000;

    const id = setInterval(() => {
      const now = Date.now();
      const remaining = Math.max(0, Math.ceil((end - now) / 1000));
      setCountdown(remaining);
      setProgress(((delay - remaining) / delay) * 100);

      if (remaining <= 0) {
        clearInterval(id);
        setSentMessage(message);
        setMessage('');
        setIsSending(false);
      }
    }, 1000);

    setTimerId(id);
  };

  // Handle Cancel
  const handleCancel = () => {
    if (timerId) clearInterval(timerId);
    setIsSending(false);
    setCountdown(0);
    setProgress(0);
  };

  // Reset state on unmount
  useEffect(() => {
    return () => {
      if (timerId) clearInterval(timerId);
    };
  }, [timerId]);

  return (
    <div className='max-w-md mx-auto p-6 border rounded-lg shadow-sm bg-white space-y-4'>
      <h2 className='text-2xl font-bold text-gray-800'>DM Delay Button (Enhanced)</h2>

      {/* Message input */}
      <Textarea
        placeholder='Type Your Message'
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        disabled={isSending}
      />

      {/* Delay input */}
      <Input
        type='number'
        placeholder='Delay in Seconds'
        value={delay}
        onChange={(e) => setDelay(Number(e.target.value))}
        disabled={isSending}
      />

      {/* Progress bar and countdown */}
      {isSending && (
        <div className='space-y-2'>
          <div className='w-full bg-gray-200 rounded-full h-2'>
            <div
              className='bg-blue-500 h-2 rounded-full'
              style={{ width: `${progress}%`, transition: 'width 1s linear' }}
            ></div>
          </div>
          <p className='text-gray-600 text-sm'>Sending in {countdown}s...</p>
        </div>
      )}

      {/* Send / Cancel Buttons */}
      {!isSending ? (
        <Button
          className='w-full'
          onClick={handleSend}
          disabled={!message.trim() || delay <= 0}
        >
          Send With Delay
        </Button>
      ) : (
        <Button className='w-full' variant='destructive' onClick={handleCancel}>
          Cancel Sending
        </Button>
      )}

      {/* Show sent message */}
      {sentMessage && (
        <div className='bg-green-100 border rounded p-3 text-green-900'>
          <p className='font-semibold'>Message Sent:</p>
          <p>{sentMessage}</p>
        </div>
      )}
    </div>
  );
};

export default MessageForm;

