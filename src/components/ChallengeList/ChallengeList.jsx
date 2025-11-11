import { useState } from "react";
import { deleteChallenge, editChallenge, setSearchFilter, setStatusFilter, toggleComplete } from "../../redux/features/challenges/challengeSlice";
import { useDispatch, useSelector } from "react-redux";

// styles import
import classes from './ChallengeList.module.css';

const ChallengeList = () => {
  const { filter, challenges } = useSelector((state) => state.challenges)

  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState('');

  const dispatch = useDispatch()

  const filteredChallenge = challenges.filter(challenge => {
    if (filter.status === 'completed') return challenge.completed;
    if (filter.status === 'pending') return !challenge.completed;
    return true;
  }).filter(challenge => challenge.text.toLowerCase().includes(filter.search.toLowerCase()))

  const handleEdit = (id, text) => {
    setEditId(id);
    setEditText(text);
  }

  const handleSave = (id) => {
    if (editText.trim()) {
      dispatch(editChallenge({ id, newText: editText.trim() }))
      setEditId(null);
      setEditText('');
    }
  }
  return (
    <div>
      <div>
        <input
          className={classes.searchChallenge}
          type="text"
          placeholder="Search challenge"
          value={filter.search}
          onChange={(event) => dispatch(setSearchFilter(event.target.value))}
        />
      </div>




      <ul className={classes.challengeList}>
        <div className={classes.tabs}>
          {
            ['all', 'completed', 'pending'].map((status, index) => (
              <li key={index}>
                <button
                  onClick={() => dispatch(setStatusFilter(status))}
                  className={(filter.status === status ? classes.tabsButton : classes.tabsInactive)}
                >
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </button>
              </li>
            ))
          }
        </div>


        {filteredChallenge.length === 0 && <p>No challenges found.</p>}
        {
          filteredChallenge.map(challenge => (
            <li key={challenge.id} className={classes.checkList}>
              <div className={classes.checkBox}>
                <input
                  type="checkbox"
                  checked={challenge.completed}
                  onChange={() => dispatch(toggleComplete(challenge.id))}
                />
                {
                  editId === challenge.id ? (
                    <input type="text" value={editText} onChange={(event) => setEditText(event.target.value)} />
                  ) : (
                    <span className={challenge.completed ? classes.challengeComplete : ''}>{challenge.text}</span>
                  )
                }
              </div>

              <div className={classes.challengeButtons}>
                {
                  editId === challenge.id ? (
                    <button
                      className={classes.saveButton}
                      onClick={() => handleSave(challenge.id)}
                    >
                      Save
                    </button>
                  ) : (
                    <button
                      className={classes.editButton}
                      onClick={() => handleEdit(challenge.id, challenge.text)}
                    >
                      Edit
                    </button>
                  )
                }
                <button
                  className={classes.deleteButton}
                  onClick={() => dispatch(deleteChallenge(challenge.id))}
                >
                  Delete
                </button>
              </div>
            </li>
          ))
        }
      </ul>
    </div>
  );
}

export default ChallengeList