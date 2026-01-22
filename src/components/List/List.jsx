import Listitem from "../Listitem/Listitem";

export default function List(props) {
    if (!props.list.length) {
        return <h3>Empty List</h3>;
    }

    return (
    <>
        <ul>
        {props.list.map((item) => (
            <Listitem 
                key={item.id} 
                listitem={item} 
                onRemoveClick = {props.removeHandler} 
                toggleIsCompletedItem ={props.toggleIsCompletedItem}
            />
            ))}
        </ul>
    </>
    );
}
