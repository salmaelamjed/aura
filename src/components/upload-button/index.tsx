import React, { useState } from 'react'
import { FieldErrors, FieldValues, UseFormRegister } from 'react-hook-form'
import { Label } from '../ui/label'
import { Edit, CheckCircle } from 'lucide-react'
import { Input } from '../ui/input'
import { ErrorMessage } from '@hookform/error-message'

type Props = {
  register: UseFormRegister<any>
  errors: FieldErrors<FieldValues>
  label: string
  classname?: string
  onUploadComplete?: () => void
}

type UploadState = 'idle' | 'uploading' | 'success'

const UploadButton = ({ register, errors, label, classname, onUploadComplete }: Props) => {
  const [uploadState, setUploadState] = useState<UploadState>('idle')
  const [progress, setProgress] = useState(0)
  const [fileName, setFileName] = useState('')

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setFileName(file.name)
    setUploadState('uploading')
    setProgress(0)

    // Simulate upload progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setUploadState('success')
          onUploadComplete?.()
          return 100
        }
        return prev + 10
      })
    }, 150)
  }

  const getStateStyles = () => {
    switch (uploadState) {
      case 'uploading':
        return 'bg-muted border-upload-progress'
      case 'success':
        return 'bg-upload-success-bg border-upload-success'
      default:
        return ''
    }
  }

  return (
    <>
      <div className={`gap-2 ${classname}`}>
        <Label
          htmlFor='upload-button'
          className={`relative flex gap-2 p-4 border rounded-lg cursor-pointer font-semibold text-sm items-center overflow-hidden transition-all duration-300 ${getStateStyles()}`}
        >
          <Input
            {...register('image')}
            type="file"
            id="upload-button"
            className="absolute inset-0 opacity-0 cursor-pointer "
            tabIndex={-1}
            onChange={handleFileChange}
          />

          {/* Progress bar background */}
          {uploadState === 'uploading' && (
            <div
              className="absolute left-0 top-0 h-full bg-purple-300 transition-all duration-300 origin-left"
              style={{ width: `${progress}%` }}
            />
          )}

          {/* Content */}
          <div className="relative z-10 flex items-center gap-2 w-full ">
            {uploadState === 'success' ? (
              <>
                <CheckCircle className="w-5 h-5 text-green-400 " />
                <span className="text-upload-success">File uploaded successfully</span>
              </>
            ) : uploadState === 'uploading' ? (
              <>
                <div className="w-5 h-5 border-2  border-t-transparent rounded-full animate-spin text-purple" />
                <span className="text-foreground">Uploading... {progress}%</span>
              </>
            ) : (
              <>
                <Edit className="w-5 h-5" />
                <span>{label}</span>
              </>
            )}
          </div>
        </Label>

        {uploadState === 'idle' && (
          <p className="text-sm text-muted-foreground ml-2 mt-2">
            Recommended size is 300px × 300px, less than 2MB
          </p>
        )}

        {uploadState === 'success' && fileName && (
          <p className="text-sm text-upload-success ml-2 mt-2">
            {fileName}
          </p>
        )}
      </div>

      <ErrorMessage
        errors={errors}
        name='image'
        render={({ message }) => (
          <p className='text-destructive mt-2'>
            {message === "Required " ? "" : message}
          </p>
        )}
      />
    </>
  )
}

export default UploadButton
