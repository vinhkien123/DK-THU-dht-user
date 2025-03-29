import React from 'react';
import FilterItem from '../FilterItem/FilterItem';
import { Offcanvas } from 'react-bootstrap';

const SidebarFilter = ({ show, handleClose }) => {
    return (
        // <div className='sidebar-filter-div'>
        //     <div className='list-item'>
        //         <FilterItem />
        //         <FilterItem />
        //         <FilterItem />
        //     </div>
        // </div>
        <Offcanvas show={show} onHide={handleClose}>
            <Offcanvas.Header closeButton></Offcanvas.Header>
            <Offcanvas.Body>
                <FilterItem />
            </Offcanvas.Body>
        </Offcanvas>
    );
};

export default SidebarFilter;
