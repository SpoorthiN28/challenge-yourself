import { useState } from "react";
import { useDispatch } from "react-redux";
import { addChallenge } from '../../redux/features/challenges/challengeSlice'
import { nanoid } from "nanoid";

// styles import
import classes from './ChallengeForm.module.css';

const ChallengeForm = () => {
  const [text, setText] = useState('');

  const dispatch = useDispatch()

  const handleSubmit = (event) => {
    event.preventDefault();

    if (text.trim() === '') return;

    dispatch(addChallenge({
      id: nanoid(),
      text: text.trim(),
      completed: false,
    }))

    setText('')
  }

  return (
    <form className={classes.newChallenge} onSubmit={handleSubmit}>
      <input
        className={classes.challengeTitle}
        type="text"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Add new challenge"
      />
      <button className={classes.addChallengeButton} type="submit">Add Challenge</button>
    </form>
  );
}

export default ChallengeForm;