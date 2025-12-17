/* Task 1: Compile Participant Details with Shorthand Property Names */
// TODO: Construct an object named `participant` with properties for `name`, `age`, and `studyField`. Utilize shorthand property names to
//  simplify your code.
const name = "Alice";
const age = 28;
const studyField = "Biology";

const participant = {
  name,
  age,
  studyField
};
console.log(participant);

/* Task 2: Implement a Shorthand Function for Participant Info */
// TODO: Copy the `participant` object by adding a shorthand method named `displayInfo` that prints the participant's details using `this` 
// and a template string.
const participantWithMethod = {
  ...participant,
  displayInfo() {
    console.log(`Name: ${this.name}, Age: ${this.age}, Study Field: ${this.studyField}`);
  }
};
participantWithMethod.displayInfo();

/* Task 3: Implement a Same Shorthand Arrow Function for Participant Info */
// TODO: Echo the above task with an arrow function. Observe the behavior of `this` and explain your findings.
const participantWithArrowFunction = {
  ...participant,
  displayInfo: () => {
    console.log(`Name: ${participant.name}, Age: ${participant.age}, Study Field: ${participant.studyField}`);
  }
};
participantWithArrowFunction.displayInfo();
/*
 Observations: in the arrow function, `this` does not refer to the `participantWithArrowFunction` object. Instead, it refers to the surrounding lexical context, which is the global scope in this case. Therefore, we had to access the properties directly from the `participant` object instead of using `this`.
 TODO: Explain here.
 */

/* Task 4: Using Computed Property Names */
// TODO: Implement a function named `updateParticipantInfo` that takes a property name and value as arguments alongside an object 
// and returns a new object with that property dynamically set.
const updateParticipantInfo = (obj, propName, propValue) => {
  return {
    ...obj,
    [propName]: propValue
  };
}
const updatedParticipant = updateParticipantInfo(participant, 'hobby', 'Photography');
console.log(updatedParticipant);
