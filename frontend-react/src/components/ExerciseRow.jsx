import { MdEdit, MdDelete } from 'react-icons/md';


function ExerciseRow({exercise, onDelete, onEdit}) {

    return (
        <tr>
            <td className='icon-col'><MdDelete onClick={() => onDelete(exercise._id)}></MdDelete></td>
            <td className='main-col'>{exercise.name}</td>
            <td className='main-col'>{exercise.reps}</td>
            <td className='main-col'>{exercise.weight}</td>
            <td className='main-col'>{exercise.unit}</td>
            <td className='main-col'>{exercise.date?.split('T')[0]}</td>
            <td className='icon-col'><MdEdit onClick={() => onEdit(exercise)}></MdEdit></td>
        </tr>
    )
}

export default ExerciseRow;
