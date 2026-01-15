// QuestionsForm.tsx
import React from 'react'
import { FieldErrors, FieldValues, UseFormRegister } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import FormGenerator from '../forms/form-generator'

type Props = {
    questions: {
        id: string 
        question: string 
        answered: string | null
    }[]
    register: UseFormRegister<FieldValues>
    error: FieldErrors<FieldValues>
    onNext(): void
}

const QuestionsForm = ({ questions, register, error, onNext }: Props) => {
    console.log(questions)
    
    return (
        <div className='flex flex-col min-h-[89vh] px-4 w-full'>
            {/* Titre */}
            <div className="w-full max-w-4xl mx-auto text-center mb-8">
                <h2 className="font-bold text-3xl sm:text-4xl md:text-5xl">Details</h2>
            </div>

            {/* Conteneur des questions */}
            <div className="w-full max-w-4xl mx-auto space-y-6 flex-grow">
                {questions.map((question) => (
                    <div 
                        key={question.id} 
                        className="flex justify-center w-full"
                    >
                        <div className="w-full max-w-2xl">
                            <FormGenerator
                                defaultValue={question.answered || ''}
                                name={`question-${question.id}`}
                                errors={error}
                                register={register}
                                label={question.question}
                                type='text'
                                inputType='input'
                                placeholder={question.answered || 'No answer yet'}
                            />
                        </div>
                    </div>
                ))}
            </div>

            {/* Bouton Next - aligné à droite en bas */}
            <div className="w-full max-w-4xl mx-auto mt-8 md:mt-12 flex justify-end">
                <Button
                    className='bg-purple hover:bg-purple-700 px-8 py-6 text-base sm:text-lg'
                    type='button'
                    onClick={onNext}
                >
                    Next
                </Button>
            </div>
        </div>
    )
}

export default QuestionsForm