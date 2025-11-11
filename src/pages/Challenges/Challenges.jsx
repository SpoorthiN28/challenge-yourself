import ChallengeForm from "../../components/ChallengeForm/ChallengeForm";
import ChallengeList from "../../components/ChallengeList/ChallengeList";

// styles import
import className from "./Challenges.module.css";

function ChallengesPage() {
  return (
    <div className={className.mainHeader}>
      <h1>Your Challenges</h1>
      <ChallengeForm />
      <ChallengeList />
    </div>
  );
}

export default ChallengesPage