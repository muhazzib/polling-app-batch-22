import PollResult from './PollResult';
import PollsCardFieldset from './PollsCard-Fieldset';
import './PollsCard.css';

const PollsCard = ({ poll, alreadyVotedPolls, onChangeVote, deletePoll }) => {
  return (
    <div className="polls-card">
      <div className='polls-card-header'>
        <p>{poll.title}</p>
        <button onClick={() => deletePoll(poll.id)}>Delete</button>
      </div>

      <PollResult poll={poll} />

      <PollsCardFieldset poll={poll} alreadyVotedPolls={alreadyVotedPolls} onChangeVote={onChangeVote} />  
    </div>
  );
};

export default PollsCard;