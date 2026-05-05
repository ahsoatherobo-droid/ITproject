const booking_form = document.getElementById('booking-form')
const people_input = document.getElementById('num-of-people-input')
const date_input = document.getElementById('date-input')
const time_input = document.getElementById('time-input')
const booking_error = document.getElementById('booking-error')
const booking_complete = document.getElementById('booking-complete')

booking_form.addEventListener('submit', (e) => {
  let errors = []


  errors = getBookingErrors(people_input.value, date_input.value, time_input.value)


  if(errors.length > 0){
    e.preventDefault() 
    booking_error.innerText = errors.join(", ") 
  }
})


function getBookingErrors(people, date, time){
  let errors = []

  if(people === '' || people === null){
    errors.push('number of people is required')
    people_input.parentElement.classList.add('incorrect')
  }

  if(date === '' || date === null){
    errors.push('date is required')
    date_input.parentElement.classList.add('incorrect')
  }

  if(time === '' || time === null){
    errors.push('time is required')
    time_input.parentElement.classList.add('incorrect')
  }


  return errors
}



const all_inputs = [people_input, date_input, time_input]

all_inputs.forEach(input => {
  input.addEventListener('input', () => {
    if(input.parentElement.classList.contains){
      booking_error.innerText = ''
    }
  })
})