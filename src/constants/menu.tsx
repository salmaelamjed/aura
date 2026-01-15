import {MessagesSquare, LayoutDashboard, Mail, MessageCircleMore, MessageSquareMore, Settings, Settings2, SquareUser, TimerOff, Star, LifeBuoy, MessageCircleQuestion, MessageSquareText } from "lucide-react";

type SIDE_BAR_MENU_PROPS ={
    label: string
    icon: JSX.Element 
    path: string
}
export const SIDE_BAR_MENU: SIDE_BAR_MENU_PROPS[]=[
    {
        label: 'Dashboard',
        icon:<LayoutDashboard/>,
        path:'dashboard',
    },
    {
        label: 'Conversations',
        icon:<MessageSquareMore/>,
        path:'conversation',
    },
    {
        label: 'Integrations',
        icon:<Settings2/>,
        path:'integration',
    },
    {
        label: 'Settings',
        icon:<Settings/>,
        path:'settings',
    },
    {
        label: 'Appointments',
        icon:<SquareUser/>,
        path:'appointment',
    },
    {
        label: 'Email Marketing',
        icon:<Mail/>,
        path:'email-marketing',
    },
    
]

type TABS_MENU_PROPS={
    label : string 
    icon?: JSX.Element
}

export const TABS_MENU: TABS_MENU_PROPS[] =[
    {
        label:'unread',
        icon: <MessageCircleMore/>,
    },
    {
        label: 'all',
       icon:<MessagesSquare/>
    },
    {
        label:'expired',
        icon:<TimerOff/>
    },
    {
        label:'starred',
        icon:<Star/>
    }
]

export const HELP_DESK_TABS_MENU: TABS_MENU_PROPS[] = [
    {
        label:'help desk',
        icon:<LifeBuoy/>

    },
    {
        label: 'questions',
        icon:<MessageCircleQuestion/> 
    }
]

export const APPOINTMENT_TABLE_HEADER=[
    'Name',
    'RequestedTime',
    'Added Time',
    'Domain',
]
 export const EMAIL_MERKETING_HEADER=['Id','Email', 'Answers','Domain']

export const BOT_TABS_MENU: TABS_MENU_PROPS[]= [
    {
        label:'chat',
        icon:<MessageSquareText/>
    },
    {
        label:'helpdesk',
        icon:<LifeBuoy/>
    }
]