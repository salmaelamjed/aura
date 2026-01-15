import { Section } from '@/components/section-label'
import { CheckCircle2, Copy } from 'lucide-react'
import React, { useState } from 'react'
import { toast } from 'sonner'

type Props = {
    id: string
}

export const CodeSnippet = ({ id }: Props) => {
    const [copied, setCopied] = useState(false)

    const snippet = `
   const iframe = document.createElement("iframe");

   const iframeStyles = (styleString) => {
     const style = document.createElement('style');
     style.textContent = styleString;
     document.head.append(style)
   }

   iframeStyles('
     .chat-frame {
         position: fixed;
         bottom: 50px;
         right: 50px;
         border: none;
     }
   ')

   iframe.src = "http://localhost:3000/chatbot"
   iframe.classList.add('chat-frame')
   document.body.appendChild(iframe)

   window.addEventListener("message", (e) => {
     if (e.origin !== "http://localhost:3000") return null
     let dimensions = JSON.parse(e.data)
     iframe.width = dimensions.width
     iframe.height = dimensions.height
     iframe.contentWindow.postMessage("${id}", 'http://localhost:3000/')
   })
   `

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(snippet)
            setCopied(true)
            toast.success("Code snippet copied to clipboard!")
            setTimeout(() => setCopied(false), 2000)
        } catch (err: any) {
            toast.error("Failed to copy", err)
        }
    }

    return (
        <div className='mt-10 flex flex-col gap-5 items-start w-full'>
            <Section
                label="Code Snippet"
                message="Copy and paste this code snippet into the header 
                tag of your website"
            />
            <div className="bg-cream px-4 md:px-6 lg:px-10 rounded-lg w-full max-w-full md:max-w-3xl lg:max-w-4xl xl:max-w-5xl relative overflow-hidden ">
                {copied ?
                    <CheckCircle2 className="absolute top-5 right-5 cursor-pointer text-green-600 z-10" /> :
                    <Copy
                        onClick={handleCopy}
                        className='absolute top-5 right-5 text-gray-400 cursor-pointer hover:text-gray-600 transition-colors z-10'
                    />
                }
                <div className="overflow-x-auto">
                    <pre className="p-4 min-w-min">
                        <code className='text-gray-500 text-xs sm:text-sm md:text-base font-mono whitespace-pre-wrap break-all'>
                            {snippet}
                        </code>
                    </pre>
                </div>
            </div>
        </div>
    )
}