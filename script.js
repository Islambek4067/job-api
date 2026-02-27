const section = document.querySelector('section')
const input = document.querySelector('.input')
const searchBtn = document.querySelector('.search')
const selection = document.querySelector('.selection')
const getjs = async (params) => {
  const res = await fetch('https://www.arbeitnow.com/api/job-board-api')
  const dataFirst = await res.json();
  const mainData = dataFirst.data;
  console.log(selection.value);

  

  function showJobs(job){
    section.insertAdjacentHTML('beforeend', `
      <div style="padding: 20px;border:solid black 1px;border-radius:5px">
      <h2 style="font-weight:  bold;">${job.title}</h2>
      <p>Company Name: ${job.company_name}</p>
      <p>Location: ${job.location}</p>
    </div>
      `)
  }
  mainData.forEach(el => {
    showJobs(el)
  })

  searchBtn.addEventListener('click', ()=>{
          section.innerHTML = ""
    
    const findJob = mainData.find(e => e.title.toLowerCase().includes(input.value.toLowerCase()))
    showJobs(findJob)
     console.log(selection.value);
  })
  selection.addEventListener('change', ()=>{
    section.innerHTML = ""
    const value = selection.value;
    if(value === 'Leipzig'){
      const arr = mainData.filter(e => e.location === value);
      arr.forEach(el => {
        showJobs(el)
      })


    }
    else if(value === 'Berlin'){
      const arr = mainData.filter(e => e.location === value);
      arr.forEach(el => {
        showJobs(el)
      })


    }
    else if(value === 'Hamburg'){

      const arr = mainData.filter(e => e.location === value);
      arr.forEach(el => {
        showJobs(el)
      })


    }
    else if(value === 'Munich'){
      const arr = mainData.filter(e => e.location === value);
      arr.forEach(el => {
        showJobs(el)
      })


    }
  })



  
}

getjs()