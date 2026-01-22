import Button from "../Button/Button";
import './Listitem.css'


export default function Listitem ({ listitem, onRemoveClick, toggleIsCompletedItem}) {

    let classes = 'list-item-wrapper';
    return ( 
        <div className={listitem.isCompleted 
        ? `${classes} completed-list-item-wrapper` 
        : classes}>
            
            <li className="list-item" >
                {listitem.text}
            </li>
            <Button title="Remove item" 
            handleClick = {() => onRemoveClick(listitem.id)} 
            />

            <Button title={listitem.isCompleted ? 'Mark as nopt completed' : 'Mark as completed'} 
            handleClick = {() => toggleIsCompletedItem(listitem.id)} 
            />
        </div>
    );
}