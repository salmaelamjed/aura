'use client'
import React from 'react'
import { useFilterQuetions } from '@/hooks/settings/use-settings'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Section } from '@/components/section-label'
import FormGenerator from '@/components/forms/form-generator'
import { Button } from '@/components/ui/button'
import { Loader } from '@/components/loader'
import { ListFilter, MessageCircleQuestion } from 'lucide-react'

type Props = {
  id: string
}

const FilterQuestions = ({ id }: Props) => {
  const { loading, submitting, errors, register, isQuestions, OnAddFilterQuestions } = useFilterQuetions(id)
  
  return (
    <Card className="w-full shadow-md border-border/50 overflow-hidden animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Form Section */}
        <div className="border-b lg:border-b-0 lg:border-r border-border">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-lg font-display">
              <MessageCircleQuestion className="h-5 w-5 text-primary" />
              Add Filter Question
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <form
              onSubmit={OnAddFilterQuestions}
              className="flex flex-col gap-5"
            >
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-3">
                  <Section
                    label="Question"
                    message="Add a question that you want your chatbot to ask"
                  />
                  <FormGenerator
                    inputType="input"
                    register={register}
                    errors={errors}
                    form="filter-question-form"
                    name="question"
                    placeholder="Type your question"
                    type="text"
                  />
                </div>
                <div className="flex flex-col gap-3">
                  <Section
                    label="Answer to question"
                    message="The expected answer format for the question above"
                  />
                  <FormGenerator
                    inputType="textarea"
                    register={register}
                    errors={errors}
                    form="filter-questions-form"
                    name="answer"
                    placeholder="Type the expected answer format"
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
              <ListFilter className="h-5 w-5 text-primary" />
              Filter Questions
              <span className="ml-auto text-sm font-normal text-muted-foreground">
                {isQuestions.length} questions
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0 chat-window overflow-auto">
            <Loader loading={loading}>
              {isQuestions.length ? (
                <div className="space-y-2">
                  {isQuestions.map((question, index) => (
                    <div
                      key={question.id}
                      className="p-4 bg-muted/50 rounded-lg border border-border/50 
                        hover:border-primary/30 hover:bg-accent/50 transition-all cursor-default
                        animate-slide-up"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <p className="font-medium text-sm text-foreground">
                        {question.question}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <ListFilter className="h-12 w-12 text-muted-foreground/50 mb-3" />
                  <p className="text-muted-foreground text-sm">No filter questions yet</p>
                  <p className="text-muted-foreground/70 text-xs mt-1">Add questions for lead capture</p>
                </div>
              )}
            </Loader>
          </CardContent>
        </div>
      </div>
    </Card>
  )
}

export default FilterQuestions