import React from 'react';
import FilterItem from '../FilterItem/FilterItem';
// import { Offcanvas } from 'react-bootstrap';
import SortItem from '../SortItem/SortItem';
import { Drawer } from 'antd';

const SidebarFilter = ({ show, handleClose }) => {
    return (
        <Drawer title="Bộ lọc" open={show} onClose={handleClose} width={300} placement="left">
            {/* <Offcanvas.Header closeButton></Offcanvas.Header> */}
            <div className="d-flex flex-column gap-3">
                <SortItem onclose={handleClose} />
                <FilterItem onclose={handleClose} />
            </div>
        </Drawer>
    );
};

export default SidebarFilter;
