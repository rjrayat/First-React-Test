export default function Singer ({singer}) {
    console.log(singer);
    return (
        <div>   

        <h5>Name: {singer.name}  Age : {singer.age}</h5>
        
        </div>
       
    )
}