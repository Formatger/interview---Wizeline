import { useState } from "react";

export default function List() {

  const [item, setItem] = useState(null)
  const [list, setList] = useState([])

  function handleAdd(){
    return (
        setList([...list, item])
    )
  };

  function handleDelete(item){
    const newList = list.filter(e => e !== item)
    return(
        setList(newList)
    )
  };

  return (
    <>
        <div
            style={{
                
                width: "100vw",
                display: "flex",
                flexDirection:"column",
                justifyContent:"center",
                alignItems:"center",
                gap:"20px"
                }
            }>
                <h1>TITLE</h1>
                <input
                    type = 'text'
                    value = {item}
                    placeholder="Enter Item"
                    onChange={(e)=> setItem(e.target.value)}>
                </input>
                <button
                    onClick={handleAdd}
                    >
                        Add Item
                </button>
                <div>
                    {list.map((item) =>
                        <div>
                            <li>{item}</li>  
                            <input
                                type= "checkbox"
                                >
                            </input>
                            <button
                                onClick={() => handleDelete(item)}
                                >
                                    Delete
                            </button>
                        </div>            
                        )
                    }
                </div>
        </div>
    </>
  );
}