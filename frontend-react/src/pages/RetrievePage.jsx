import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ExerciseTable from '../components/ExerciseTable';

function RetrievePage({exercises, setExercises, setExerciseToUpdate}) {
    const navigate = useNavigate();

    // get exercises collection from database
    const loadExercises = async () => {
        const response = await fetch('/exercises');
        const data = await response.json();
        setExercises(data)
    }

    // display populated exercise table on page load
    useEffect( () => {loadExercises()}, []);

    // send request to delete an exercise
    const onDelete = async (_id) => {
        const response = await fetch(
            `/exercises/${_id}`,
            {method: 'DELETE'}
        );
        if (response.status === 204) {
            // update the exercises state variable
            // filter - return all documents that return true
            setExercises(exercises.filter(m => m._id !== _id))
        } else {
            alert(`Failed to delete the exercise with _id = ${_id}`);
        }
    }

    // set an exercise to update
    const onEdit = (exercise) => {
        setExerciseToUpdate(exercise);
        navigate('/update');
    }

    return (
        <div>
            <ExerciseTable exercises={exercises} onDelete={onDelete} onEdit={onEdit}></ExerciseTable>
        </div>
    )
}

export default RetrievePage;
