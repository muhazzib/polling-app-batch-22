import PollResult from './PollResult';
import PollsCardFieldset from './PollsCard-Fieldset';
import './PollsCard.css';

const PollsCard = ({ poll, alreadyVotedPolls, onChangeVote }) => {
  return (
    <div className="polls-card">
      <p>{poll.title}</p>

      <PollResult poll={poll} />

      <PollsCardFieldset poll={poll} alreadyVotedPolls={alreadyVotedPolls} onChangeVote={onChangeVote} />  
    </div>
  );
};

export default PollsCard;