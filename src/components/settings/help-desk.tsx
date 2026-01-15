'use client'
import React from 'react'
import { Section } from '@/components/section-label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useHelpDesk } from '@/hooks/settings/use-settings'
import FormGenerator from '@/components/forms/form-generator'
import { Button } from '@/components/ui/button'
import { Loader } from '@/components/loader'
import Accordion from '@/components/accordion'
import { HelpCircle, MessageSquarePlus } from 'lucide-react'

type Props = {
  id: string
}

const HelpDesk = ({ id }: Props) => {
  const { loading, submitting, errors, register, onSubmitQuestion, isQuestions } = useHelpDesk(id)
  
  return (
    <Card className="w-full shadow-md border-border/50 overflow-hidden animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Form Section */}
        <div className="border-b lg:border-b-0 lg:border-r border-border">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-lg font-display">
              <MessageSquarePlus className="h-5 w-5 text-primary" />
              Add FAQ
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <form
              onSubmit={onSubmitQuestion}
              className="flex flex-col gap-5"
            >
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-3">
                  <Section
                    label="Question"
                    message="Add a question that you believe is frequently asked"
                  />
                  <FormGenerator
                    inputType="input"
                    register={register}
                    errors={errors}
                    name="question"
                    placeholder="Type your question"
                    type="text"
                  />
                </div>
                <div className="flex flex-col gap-3">
                  <Section
                    label="Answer to question"
                    message="The answer for the question above"
                  />
                  <FormGenerator
                    inputType="textarea"
                    register={register}
                    errors={errors}
                    name="answer"
                    form="help-desk-form"
                    placeholder="Type your answer"
                    type="text"
                    lines={4}
                  />
                </div>
              </div>
              
              <Button
                type="submit"
                className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground font-medium h-11 px-6 rounded-lg transition-all hover:shadow-glow"
                disabled={submitting}
              >
                {submitting ? 'Creating...' : 'Create Question'}
              </Button>
            </form>
          </CardContent>
        </div>
        
        {/* Questions List Section */}
        <div>
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-lg font-display">
              <HelpCircle className="h-5 w-5 text-primary" />
              FAQ List
              <span className="ml-auto text-sm font-normal text-muted-foreground">
                {isQuestions.length} questions
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0 chat-window overflow-auto">
            <Loader loading={loading}>
              {isQuestions.length ? (
                <div className="space-y-1">
                  {isQuestions.map((question, index) => (
                    <div 
                      key={question.id} 
                      className="animate-slide-up"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <Accordion
                        trigger={question.question}
                        content={question.answer}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <HelpCircle className="h-12 w-12 text-muted-foreground/50 mb-3" />
                  <p className="text-muted-foreground text-sm">No questions yet</p>
                  <p className="text-muted-foreground/70 text-xs mt-1">Add your first FAQ question</p>
                </div>
              )}
            </Loader>
          </CardContent>
        </div>
      </div>
    </Card>
  )
}

export default HelpDesk