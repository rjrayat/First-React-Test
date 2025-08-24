// export default function Todo ({task, isDone}) {
//     if (isDone === true){
//         return (
//             <li>{task}</li>
//         )
//     }else {
//         return <li>{task}</li>
//     }
// }

export default function Todo ({task, isDone}){
    let listItem;
    return (
        <li>{isDone ? listItem = "Finished" : listItem = "Progress"} : {task}</li>
    )
}