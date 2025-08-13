import React from 'react'
import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';
import players from './Players';

const Playerscard = ({player}) => {
  return (
    <div class="cat">
        <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={player.image} />
      <Card.Body>
        <Card.Title> {player.name} </Card.Title>
        <Card.Text>
           
        </Card.Text>
      </Card.Body>
      <ListGroup className="list-group-flush">
        <ListGroup.Item> team :{player.team}</ListGroup.Item>
        <ListGroup.Item> number:{player.shirt}</ListGroup.Item>
        <ListGroup.Item> age :{player.age}</ListGroup.Item>
      </ListGroup>
    </Card>
    </div>
  )
}

export default Playerscard