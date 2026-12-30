import PollResult from './PollResult';
import './PollsCard.css';
import PollFieldSet from './PollFieldSet';

const PollsCard = ({ poll, alreadyVotedPolls, onChangeVote, deletePoll }) => {
  return (
    <div className="polls-card">
      <div className='polls-card-header'>
        <p>{poll.title}</p>
        <button onClick={() => deletePoll(poll.id)}>Delete</button>
      </div>

      <PollResult poll={poll} />

      
      <PollFieldSet poll={poll} alreadyVotedPolls={alreadyVotedPolls} onChangeVote={onChangeVote} />
    </div>
  );
};

export default PollsCard;