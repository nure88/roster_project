const Card = ({ singleData, onHandleclick }) => {
  const {id,title,description,status, priority,createdAt,assignee} = singleData;
  return (
    <div className="bg-white cursor-pointer shadow-md rounded-xl p-5 h-auto flex flex-col justify-between hover:shadow-lg transition]" onClick={() =>  onHandleclick(title)}>


<div className="flex items-center justify-between mb-5">
<div>
  <h2 className="text-md"> Title: {title}</h2>
</div>

<div className= {`flex items-center gap-2 px-2 rounded-2xl ${status === "Resolved"?
  "bg-green-200 text-green-600": status === "In Progress"? "bg-amber-200 text-amber-700 p-0.5": "bg-red-500"
}`}>

<span className={`h-3 w-3 rounded-full ${status === "Resolved"? "bg-green-500 text-green-500": status === "In Progress"? "bg-amber-400 w-3 h-3":status === "Resolved"? "bg-purple-400 h-3 w-3 text-purple-500": "bg-red-500"}`}></span>
<span className="text-shadow-md">{status}</span>

</div>


</div>



  <p className="text-sm text-gray-500">Description: {description}</p>


<div className="flex justify-between items-center">

<div className="flex items-center gap-3">
  <div>
    <p>#{id}</p>
  </div>
  <div>
    <p className={`${priority === "High"? "bg-red-500 px-2 rounded": priority === "Low"? "bg-green-500 px-2 rounded": priority === "Medium" ? "bg-purple-500 px-2 rounded": "bg-indigo-500"}`}>{priority}</p>
  </div>

</div>

<div>p</div>


</div>



</div>
      
    
  );
};

export default Card;
