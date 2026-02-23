
function RecipieCard({title,image,difficulty,prep}) {
    return(

        <div className="w-72 bg-white rounded-lg shadow-lg overflow-hidden">

  <img
    src={image}
    alt="picture"
    className="w-full h-40 object-cover"

  />

  <div className="p-4 flex flex-col gap-3">
    
    <h2 className="text-lg font-semibold text-gray-800">
      {title}
    </h2>
    
    <div className="flex flex-col gap-4 w-full h-14 ">

      <div>
      <p className="font-semibold text-sm w-full">preperation time :{prep} mins</p>
      </div>

      <div>
      <p className="font-semibold text-sm w-full">difficulty : {difficulty}</p>
   
      </div>
    </div>

    <button className="bg-amber-500 text-white py-2 rounded-md hover:bg-amber-600 transition">
      See Recepie
    </button>

  </div>

</div>
    )
}
export default RecipieCard