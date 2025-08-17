import React, { useRef } from 'react'
import './Testimonials.css'
import next_icon  from '../../assets/next-icon.png'
import back_icon  from '../../assets/back-icon.png'
import user_1  from '../../assets/user-1.png'
import user_2  from '../../assets/user-2.png'
import user_3  from '../../assets/user-3.png'
import user_4  from '../../assets/user-4.png'
const Testimonials = () => {

    const slider=useRef();
    let tx=0;

const  slideforward=()=>{
    if(tx>-50){
        tx-=25
    }
    slider.current.style.transform=` translateX(${tx}%)`

}

const  slidebackward=()=>{

    if(tx<0){
        tx+=25
    }
    slider.current.style.transform=` translateX(${tx}%)`
    
}


  return (
    <div className='Testimonials'>
        <img src={next_icon} alt=""  className='next-btn' onClick={slideforward}/>
        <img src={back_icon} alt=""  className='back-btn'  onClick={slidebackward} />
        <div className="slider">
            <ul ref={slider}>
                <li>
                    <div className="slide">
                        <div className="user-info">
                            <img src={user_1} />
                            <div>
                                <h3>Nanci</h3>
                                <span>Edu Chennai</span>
                            </div>
                        </div>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Asperiores necessitatibus distinctio quos, qui dolorum magni molestias tempore dolorem rerum incidunt dolores labore, nulla assumenda laudantium ullam. Quae optio ab est!
                        </p>
                    </div>
                </li>

                <li>
                    <div className="slide">
                        <div className="user-info">
                            <img src={user_2} />
                            <div>
                                <h3>Trio</h3>
                                <span>Edu Maduri</span>
                            </div>
                        </div>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Asperiores necessitatibus distinctio quos, qui dolorum magni molestias tempore dolorem rerum incidunt dolores labore, nulla assumenda laudantium ullam. Quae optio ab est!
                        </p>
                    </div>
                </li>

                <li>
                    <div className="slide">
                        <div className="user-info">
                            <img src={user_3} />
                            <div>
                                <h3>Jesika</h3>
                                <span>Edu Kovi</span>
                            </div>
                        </div>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Asperiores necessitatibus distinctio quos, qui dolorum magni molestias tempore dolorem rerum incidunt dolores labore, nulla assumenda laudantium ullam. Quae optio ab est!
                        </p>
                    </div>
                </li>

                <li>
                    <div className="slide">
                        <div className="user-info">
                            <img src={user_4} />
                            <div>
                                <h3>Ragul</h3>
                                <span>Edu Trichy</span>
                            </div>
                        </div>
                        <p>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Asperiores necessitatibus distinctio quos, qui dolorum magni molestias tempore dolorem rerum incidunt dolores labore, nulla assumenda laudantium ullam. Quae optio ab est!
                        </p>
                    </div>
                </li>
            </ul>

        </div>
      
    </div>
  )
}

export default Testimonials
