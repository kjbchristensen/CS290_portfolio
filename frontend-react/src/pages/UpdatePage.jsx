import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function UpdatePage({exerciseToUpdate}) {
    const [name, setName] = useState(exerciseToUpdate.name);
    const [reps, setReps] = useState(exerciseToUpdate.reps);
    const [weight, setWeight] = useState(exerciseToUpdate.weight);
    const [unit, setUnit] = useState(exerciseToUpdate.unit);
    const [date, setDate] = useState(exerciseToUpdate.date?.split('T')[0]);

    const navigate = useNavigate();

    const updateExercise = async (e) => {
        e.preventDefault();
        const updatedExercise = {name, reps, weight, unit, date};
        const response = await fetch(
            `/exercises/${exerciseToUpdate._id}`, {
                method: 'PUT',
                headers: {'Content-type': 'application/json'},
                body: JSON.stringify(updatedExercise)
            }
        );
        if (response.status === 200) {
            alert("The exercise updated successfully!")
        } else {
            alert("Whoops! The exercise was not updated. Try again!")
        }
        navigate('/');
    };

    return (
        <div className='app-form'>
            <h2>Update an Exercise</h2>
            <form onSubmit={updateExercise}>
                <fieldset>
                    <p className='form-group'>
                        <label htmlFor='name'>Name</label>
                        <input 
                            type='text' 
                            id='name' 
                            value={name}
                            onChange={e => setName(e.target.value)} />
                    </p>
                    <p className='form-group'>
                        <label htmlFor='reps'>Reps</label>
                        <input 
                            type='number' 
                            id='reps' 
                            value={reps}
                            onChange={e => setReps(e.target.valueAsNumber)} />
                    </p>
                    <p className='form-group'>
                        <label htmlFor='weight'>Weight</label>
                        <input 
                            type='number' 
                            id='weight' 
                            value={weight}
                            onChange={e => setWeight(e.target.valueAsNumber)} />
                    </p>
                    <p className='form-group'>
                        <label htmlFor='unit'>Unit</label>
                        <select 
                            id='unit' 
                            value={unit} 
                            onChange={e => setUnit(e.target.value)}>
                            <option value='kgs'>kgs</option>
                            <option value='lbs'>lbs</option>
                            <option value='miles'>miles</option>
                        </select>
                    </p>
                    <p className='form-group'>
                        <label htmlFor='date'>Date</label>
                        <input type='date' id='date' value={date}
                            onChange={e => setDate(e.target.value)} />
                    </p>
                </fieldset>
                <button type='submit'>Update Exercise</button>
            </form>
        </div>
    )
}

export default UpdatePage;
