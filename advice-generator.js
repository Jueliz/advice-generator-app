const apiUrl = 'https://api.adviceslip.com/advice';

const addViceCount = document.querySelector('.advice-count-js');
const addViceContent = document.querySelector('.advice-content-js');
const clickButton = document.querySelector('.button-js');

const getAdvice = async () => {
  try{
    addViceContent.textContent = 'Loading...';
    const respons = await fetch(apiUrl);
    if(!respons.ok){
      throw new Error('Network error');
    }

    const data = await respons.json();
    addViceCount.textContent = `ADVICE #${data.slip.id}`;
    addViceContent.textContent = `"${data.slip.advice}"`
    
  }
  catch(error) {
    console.error('Could not fetch advice', error);
    addViceContent.textContent = 'Fail to load advice. please try again';
  }
}
  clickButton.addEventListener('click',  getAdvice);

  

 

