
import Card from './components/card';

const App = () => {

const jobOpenings = [
  {
    brandLogo: "https://imgs.search.brave.com/-5-9tTqcJ471choOF8MCxBFwFTQkVHiz564A1G6rlmM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzczL2I2/LzEwLzczYjYxMGNi/Y2QwMjk2OTM1YTU4/NDlkYmVjY2I3YmRi/LmpwZw",
    name: "Facebook",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$45/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/G4fmcAaAootV6KfWEAS-LTVIEyfMC0tB3CXP9PU45Zs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/cGl4YWJheS5jb20v/cGhvdG8vMjAyMi8w/OS8xOC8xOC80MC9h/cHBsZS1sb2dvLTc0/NjM3OTVfNjQwLnBu/Zw",
    name: "Apple",
    datePosted: "2 weeks ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$80/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/sEVAqcZOgcVNA49r860w7_t35uDx0l9vcWK6KghGnV4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMuc3RpY2twbmcu/Y29tL3RodW1icy82/MWZhZTJkMzk1ZTZj/YTAwMDQ3YjRmMTIu/cG5n",
    name: "Meta",
    datePosted: "3 days ago",
    post: "React Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$50/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/we4J9Nce1CapScBva4Ygw_EXcYv5Jcson02x0CePSjs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly8xMDAw/bG9nb3MubmV0L3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDE2LzEw/L0FtYXpvbi1Mb2dv/LTIwMDAtNTAweDI4/MS5wbmc",
    name: "Amazon",
    datePosted: "1 week ago",
    post: "Backend Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$70/hr",
    location: "Chennai, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/redjYxt0Bt9EC1gbkfrItGT3schXNenac5UwxoeYVFE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/ZGVzaWdubWFudGlj/LmNvbS9ibG9nL3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDE2LzA3/L05ldGZsaXgtTG9n/by5wbmc",
    name: "Netflix",
    datePosted: "10 days ago",
    post: "DevOps Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$90/hr",
    location: "Remote"
  },
  {
    brandLogo: "https://imgs.search.brave.com/vpUYt1W0SmVJGnCmpgDSAxtZok1AFsnZdiiDqRO-9Ck/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJjYXZlLmNv/bS93cC93cDY4MTA5/NzgucG5n",
    name: "Microsoft",
    datePosted: "4 days ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$60/hr",
    location: "Noida, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/nD3yKjOY9c2xNAOXoGzR2sFxNjutwgRAjaqLjhWa1pA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9sb2dv/cy13b3JsZC5uZXQv/d3AtY29udGVudC91/cGxvYWRzLzIwMjAv/MDYvQWRvYmUtTG9n/by0xOTkzLTIwMTQt/NzAweDM5NC5wbmc",
    name: "Adobe",
    datePosted: "6 days ago",
    post: "UI/UX Designer",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$65/hr",
    location: "Delhi, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/9-Y-tBWDmWEM_xAZ2zwakhKWTqr8UBtwD69uhnJeMbs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/aGF0Y2h3aXNlLmNv/bS93cC1jb250ZW50/L3VwbG9hZHMvMjAy/NS8wMS9pbWFnZS0x/NC0xMDI0eDY4NC5w/bmc",
    name: "Uber",
    datePosted: "2 days ago",
    post: "Data Scientist",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$85/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/1meX8u4ZoqvEI9lPkXqyBDkosHThxn_x0jLAqVIenxs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/bG9nby53aW5lL2Ev/bG9nby9UZXNsYSxf/SW5jLi9UZXNsYSxf/SW5jLi1Mb2dvLndp/bmUuc3Zn",
    name: "Tesla",
    datePosted: "3 weeks ago",
    post: "Embedded Systems Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$95/hr",
    location: "Pune, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/Qvv8leyIfisCTGjYaRLbr5fVFdvzeGI4fbIprqud_yM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMuZGV6ZWVuLmNv/bS91cGxvYWRzLzIw/MTQvMDcvQWlyYm5i/LWxvZ28tbWFuaXB1/bGF0aW9uX2RlemVl/bl8xLmpwZw",
    name: "Airbnb",
    datePosted: "8 days ago",
    post: "Full Stack Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$55/hr",
    location: "Remote"
  }
];
  console.log(jobOpenings);
  return (
     <div className='parent'>

    {jobOpenings.map(function(elem,idx){
    
      return  <div key={idx}><Card company= {elem.name} post={elem.post} tag1={elem.tag1} datePosted={elem.datePosted} brandLogo={elem.brandLogo} pay={elem.pay}tag2={elem.tag2}/></div>
    })}
    </div>
  )
}

export default App;