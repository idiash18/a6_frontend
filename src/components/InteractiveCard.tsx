'use client'

export default function InteractiveCard({children}:{children:React.ReactNode}){

  function onCardMouseOver(event:React.SyntheticEvent){
      const card = event.currentTarget as HTMLElement
      card.classList.remove("shadow-lg","bg-white")
      card.classList.add("shadow-2xl","bg-neutral-200")
  }

  function onCardMouseOut(event:React.SyntheticEvent){
      const card = event.currentTarget as HTMLElement
      card.classList.remove("shadow-2xl","bg-neutral-200")
      card.classList.add("shadow-lg","bg-white")
  }

  return (
      <div
        className="w-1/5 h-[300px] rounded-lg shadow-lg bg-white"
        onMouseOver={onCardMouseOver}
        onMouseOut={onCardMouseOut}
      >
        {children}
      </div>
  )
}