import React from 'react';
import FilterItem from '../FilterItem/FilterItem';
import { Offcanvas } from 'react-bootstrap';
import SortItem from '../SortItem/SortItem';

const SidebarFilter = ({ show, handleClose }) => {
    return (
        <Offcanvas show={show} onHide={handleClose} style={{ width: '280px' }}>
            <Offcanvas.Header closeButton></Offcanvas.Header>
            <div className="d-flex flex-column gap-3">
                <SortItem onclose={handleClose} />
                <FilterItem onclose={handleClose} />
            </div>
        </Offcanvas>
    );
};

export default SidebarFilter;
