import PropTypes from 'prop-types'

const Student = (props) => {
  console.log(props)
  return (
    <div className="student">
      <p>
        Name: {props.name}
      </p>

      <p>
        Age: {props.age}
      </p>

      <p>
        Student: {props.isStudent ? "Yes" : "No"}
      </p>
    </div>
  )
}

/*
  <Student name="Spongebob" age={15} isStudent={true} />
  <Student name="Patrick" age={16} isStudent={true} />
  <Student name="Squidward" age={26} isStudent={false} />
  <Student name="Sandy" age={15} isStudent={true} />
  <Student />
*/

Student.propTypes = {
  name: PropTypes.string,
  age: PropTypes.number,
  isStudent: PropTypes.bool
}

Student.defaultProps = {
  name: "Guest",
  age: 0,
  isStudent: false
}

export default Student