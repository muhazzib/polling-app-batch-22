import PollResult from './PollResult';
import Voting from './Voting';
import './PollsCard.css';
import './Voting.css';

const PollsCard = ({ poll, alreadyVotedPolls, onChangeVote }) => {
  return (
    <div className="polls-card">
      <p>{poll.title}</p>

      <PollResult poll={poll} />

      <Voting
        poll={poll}
        alreadyVotedPolls={alreadyVotedPolls}
        onChangeVote={onChangeVote}
      />
    </div>
  );
};

export default PollsCard;
