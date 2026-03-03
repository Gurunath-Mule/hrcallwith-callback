
const cl = console.log;

// Hr call using call back

function HRCALL(){

    setTimeout(() => {
        let error = Math.random() >= .2 ? false : true
        if (!error) {
            cl('candidate is shortlisted for 1st round !!!')
             FIRSTROUND()
        } else {
            cl('candidate is not shortliseted, looking anthor candidate')
        }
    }, 1500);
}


function FIRSTROUND(){

    setTimeout(() => {
        let error = Math.random() >= .2 ? false : true
        if (!error) {
            cl('candidate is shortliseted for 2nd round !!!')
             SECONDROUND()
        } else {
            cl('candidate is very poor in basick')
        }
    }, 1000);
}


function SECONDROUND(){
    setTimeout(() => {
        let error = Math.random() >= .2 ? false : true
        if (!error) {
            cl('candidate is shortlisted for final round !!!')
            FINALROUND()
        } else {
            cl('candidate is very poor in coding')
        }
    }, 800);
}


function FINALROUND(){
    
    setTimeout(() => {
        let error = Math.random() >= .2 ? false : true
        if (!error) {
            cl('The candidate is selected for given profile !!!!!')
            Swal.fire({
                title : 'The candidate is selected for given profile !!!!!',
                icon : 'success',
                timer : 2000
            })
        } else {
            cl('candidate is not able to explain his responsbilities !!!!')
              Swal.fire({
                title : 'candidate is not able to explain his responsbilities !!!!',
                icon : 'error',
                timer : 2000
            })
        }
    }, 500);
}

HRCALL()