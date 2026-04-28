
const PageHeader = ({title, description}) => {
  return (
    <div className="w-full flex flex-col px-10 py-4 gap-2">
        <h1 className="text-black text-xl">{title}</h1>
        <p className="text-gray-500 text-md">{description}</p>
    </div>
  )
}

export default PageHeader