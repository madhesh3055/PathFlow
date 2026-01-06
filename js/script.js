
function go(p){location.href=p}

function login(){
 let r=role.value,u=user.value,p=pass.value;
 if((r==='user'&&u==='user'&&p==='1234')||(r==='admin'&&u==='admin'&&p==='admin')){
  localStorage.setItem('role',r);
  go('dashboard.html');
 } else alert('Invalid Login');
}

function logout(){localStorage.clear();go('index.html')}

function selectSkill(skill){
 localStorage.setItem('skill',skill);
 go('courses.html');
}

const courseMap={
 medical:['MBBS','BDS','Nursing','Pharmacy'],
 tech:['B.Tech','BCA','AI & Data Science','Cyber Security'],
 creative:['UI/UX','Animation','Fashion Design','Architecture'],
 business:['BBA','MBA','Digital Marketing','Entrepreneurship']
};

const roadMap={
 MBBS:['12th Biology','NEET','MBBS','Internship','Doctor'],
 BDS:['12th Biology','NEET','BDS','Dentist'],
 Nursing:['12th Biology','Nursing','Staff Nurse'],
 Pharmacy:['12th Biology','B.Pharm','Pharmacist'],
 'B.Tech':['12th Maths','Engineering','Engineer'],
 BCA:['Programming','IT Career'],
 'AI & Data Science':['Maths','AI Skills','Data Scientist'],
 'Cyber Security':['Security','Ethical Hacking','Cyber Expert'],
 'UI/UX':['Design','Portfolio','Designer'],
 Animation:['Creativity','Animation Tools','Animator'],
 'Fashion Design':['Design','Fashion','Designer'],
 Architecture:['Maths','Architecture','Architect'],
 BBA:['Management','Business'],
 MBA:['Graduation','MBA','Manager'],
 'Digital Marketing':['SEO','Ads','Marketer'],
 Entrepreneurship:['Idea','Startup','Entrepreneur']
};

window.onload=()=>{
 let skill=localStorage.getItem('skill');
 let cdiv=document.getElementById('courses');
 if(skill&&cdiv){
  courseMap[skill].forEach(c=>{
   let b=document.createElement('button');
   b.innerText='🎯 '+c;
   b.className='skill';
   b.onclick=()=>{localStorage.setItem('course',c);go('roadmap.html')};
   cdiv.appendChild(b);
  });
 }

 let list=document.getElementById('roadmapList');
 let title=document.getElementById('courseTitle');
 let course=localStorage.getItem('course');
 if(list&&course){
  title.innerText=course+' Roadmap';
  roadMap[course].forEach(s=>{
   let li=document.createElement('li');
   li.innerHTML='<span class="step-text">'+s+'</span><input class="step-check" type="checkbox">';
   list.appendChild(li);
  });
 }
}

function downloadCert(){
 let c=localStorage.getItem('course');
 let t='Certificate of Completion\nCourse: '+c+'\nPATHFLOW';
 let a=document.createElement('a');
 a.href='data:text/plain;charset=utf-8,'+encodeURIComponent(t);
 a.download='PATHFLOW_'+c+'_Certificate.txt';
 a.click();
}
