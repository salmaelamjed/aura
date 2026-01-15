type SectionProps={
    label:string 
    message: string
}

export const Section = ({label , message }:SectionProps)=>{
    return(
        <div>
        <p className="text-sm  font-bold">{label}</p>
        <p className="text- text-muted-foreground font-medium" >{message}</p>
        </div>

    )
}