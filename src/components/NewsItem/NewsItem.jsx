import React from 'react';
import { useNavigate } from 'react-router-dom';
import { API_CONFIG } from '~/configs/apiConfig';
import { slug } from '~/utils/slug';

const NewsItem = ({ props }) => {
    const navigate = useNavigate();

    const handleItem = () => {
        navigate(`/news/${slug(props.title)}/${props.id}`);
    };

    return (
        <div className="news-div" onClick={handleItem}>
            <div style={{ flex: 1 }}>
                <img className='motion' src={`${API_CONFIG.IMAGE_URL}/${props.img}`} alt="" />
                <p className="title">{props.title}</p>
            </div>
            <p className="summary">{props.metadata.summary}</p>
        </div>
    );
};

export default NewsItem;
