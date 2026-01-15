import TabsMenu from '@/components/tabs'
import { TabsContent } from '@/components/ui/tabs'
import { HELP_DESK_TABS_MENU } from '@/constants/menu'
import React from 'react'
import HelpDesk from './help-desk'
import FilterQuestions from './filter-questions'
import { Sparkles } from 'lucide-react'

type Props = {
  id: string
}

const BotTrainingForm = ({ id }: Props) => {
  return (
    <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
      {/* Header */}
      <div className="flex flex-col gap-3 mb-6 sm:mb-8">
        <div className="gap-4 flex items-center">
          <h2 className="font-bold text-2xl">Bot Training</h2>
          <div className="flex items-center gap-1 bg-orange-100 text-orange-700 rounded-full px-3 py-1 text-xs font-bold">
            <Sparkles className="w-4 h-4" />
            AI-Powered Training
          </div>
        </div>
        <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
          Set FAQ questions, create questions for capturing lead information, and train your bot 
          to act the way you want it to.
        </p>
      </div>

      {/* Tabs */}
      <TabsMenu triggers={HELP_DESK_TABS_MENU}>
        <TabsContent value="help desk" className="w-full mt-0">
          <HelpDesk id={id} />
        </TabsContent>
        <TabsContent value="questions" className="w-full mt-0">
          <FilterQuestions id={id} />
        </TabsContent>
      </TabsMenu>
    </div>
  )
}

export default BotTrainingForm