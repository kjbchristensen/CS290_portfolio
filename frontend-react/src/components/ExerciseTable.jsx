import ExerciseRow from './ExerciseRow';

function ExerciseTable({exercises, onDelete, onEdit}) {
    return (
        <div className='app-table'>
            <table>
                <thead>
                    <tr>
                        <th className='icon-col'>Delete</th>
                        <th className='main-col'>Name</th>
                        <th className='main-col'>Reps</th>
                        <th className='main-col'>Weight</th>
                        <th className='main-col'>Unit</th>
                        <th className='main-col'>Date</th>
                        <th className='icon-col'>Update</th>
                    </tr>
                </thead>
                <tbody>
                    {exercises.map((exercise, i) => <ExerciseRow exercise={exercise} onDelete={onDelete} onEdit={onEdit} key={i} />)}
                </tbody>
            </table>
        </div>
    )
}

export default ExerciseTable;
