import PollForm from "./PollForm";
import PollResult from "./PollResult";
import "./PollsCard.css";

const PollsCard = ({ poll, alreadyVotedPolls, onChangeVote }) => (
  <div className="polls-card">
    <p>{poll.title}</p>
    <PollResult poll={poll} />
    <PollForm
      poll={poll}
      alreadyVotedPolls={alreadyVotedPolls}
      onChangeVote={onChangeVote}
    />
  </div>
);

export default PollsCard;
