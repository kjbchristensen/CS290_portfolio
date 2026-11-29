import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function CreatePage() {
    const [name, setName] = useState('');
    const [reps, setReps] = useState('');
    const [weight, setWeight] = useState('');
    const [unit, setUnit] = useState('placeholder');
    const [date, setDate] = useState(undefined);

    const navigate = useNavigate();

    const addExercise = async (e) => {
        e.preventDefault();
        const newExercise = {name, reps, weight, unit, date};
        const response = await fetch(
            '/exercises', {
                method: 'POST',
                headers: {'Content-type': 'application/json'},
                body: JSON.stringify(newExercise)
            }
        );
        if (response.status === 201) {
            alert("The exercise was added successfully!")
        } else {
            alert("Hmmm, something went wrong. Try adding the exercise again.")
        }
        navigate('/');
    };

    return (
        <div className='app-form'>
            <h2>Log an Exercise</h2>
            <form onSubmit={addExercise}>
                <fieldset>
                    <p className='form-group'>
                        <label htmlFor='name'>Name</label>
                        <input 
                            type='text' 
                            id='name' 
                            value={name} 
                            placeholder='Log name'
                            onChange={e => setName(e.target.value)} />
                    </p>
                    <p className='form-group'>
                        <label htmlFor='reps'>Reps</label>
                        <input 
                            type='number' 
                            id='reps' 
                            value={reps} 
                            placeholder='Log reps'
                            onChange={e => setReps(e.target.valueAsNumber)} />
                    </p>
                    <p className='form-group'>
                        <label htmlFor='weight'>Weight</label>
                        <input 
                            type='number' 
                            id='weight' 
                            value={weight} 
                            placeholder='Log weight'
                            onChange={e => setWeight(e.target.valueAsNumber)} />
                    </p>
                    <p className='form-group'>
                        <label htmlFor='unit'>Unit</label>
                        <select 
                            id='unit' 
                            value={unit} 
                            onChange={e => setUnit(e.target.value)}>
                            <option value='placeholder' disabled>Select</option>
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
                <button type='submit'>Add Exercise</button>
            </form>
        </div>
    )
}

export default CreatePage;
