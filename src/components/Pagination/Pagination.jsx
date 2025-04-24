import React, { useEffect, useMemo } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const Pagination = ({ length, limit, onCurrentPage, currentPage }) => {
    const totalPage = useMemo(() => {
        return Math.ceil(length / limit);
    }, [limit, length]);

    onCurrentPage(currentPage);
    const array = useMemo(() => {
        return [...Array(totalPage).keys()].map((i) => i + 1);
    }, [totalPage]);

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [currentPage]);

    return (
        <div className="pagination-div">
            <div className="pagi-item" onClick={() => onCurrentPage((pre) => (pre > 1 ? pre - 1 : pre))}>
                <FiChevronLeft size={18} />
            </div>
            {totalPage < 7 ? (
                array.map((item) => (
                    <div
                        key={item}
                        className={`pagi-item ${currentPage === item ? 'select' : ''}`}
                        onClick={() => onCurrentPage(item)}
                    >
                        <p>{item}</p>
                    </div>
                ))
            ) : (
                <>
                    {currentPage <= 3 && (
                        <div className="pagi-flex">
                            {array.slice(0, currentPage + 1).map((item) => (
                                <div
                                    key={item}
                                    className={`pagi-item ${currentPage === item ? 'select' : ''}`}
                                    onClick={() => onCurrentPage(item)}
                                >
                                    <p>{item}</p>
                                </div>
                            ))}
                            <div className="pagi-item">
                                <p>...</p>
                            </div>
                            <div
                                className={`pagi-item ${currentPage === totalPage ? 'select' : ''}`}
                                onClick={() => onCurrentPage(totalPage)}
                            >
                                <p>{totalPage}</p>
                            </div>
                        </div>
                    )}
                    {currentPage >= 4 && currentPage <= totalPage - 3 && (
                        <div className="pagi-flex">
                            <div
                                className={`pagi-item ${currentPage === 1 ? 'select' : ''}`}
                                onClick={() => onCurrentPage(1)}
                            >
                                <p>1</p>
                            </div>
                            <div className="pagi-item">
                                <p>...</p>
                            </div>
                            {array.slice(currentPage - 2, currentPage + 1).map((item) => (
                                <div
                                    key={item}
                                    className={`pagi-item ${currentPage === item ? 'select' : ''}`}
                                    onClick={() => onCurrentPage(item)}
                                >
                                    <p>{item}</p>
                                </div>
                            ))}
                            <div className="pagi-item">
                                <p>...</p>
                            </div>
                            <div
                                className={`pagi-item ${currentPage === totalPage ? 'select' : ''}`}
                                onClick={() => onCurrentPage(totalPage)}
                            >
                                <p>{totalPage}</p>
                            </div>
                        </div>
                    )}
                    {currentPage >= totalPage - 2 && (
                        <div className="pagi-flex">
                            <div
                                className={`pagi-item ${currentPage === 1 ? 'select' : ''}`}
                                onClick={() => onCurrentPage(1)}
                            >
                                <p>1</p>
                            </div>
                            <div className="pagi-item">
                                <p>...</p>
                            </div>
                            {array.slice(currentPage - 2, totalPage).map((item) => (
                                <div
                                    key={item}
                                    className={`pagi-item ${currentPage === item ? 'select' : ''}`}
                                    onClick={() => onCurrentPage(item)}
                                >
                                    <p>{item}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </>
            )}

            <div className="pagi-item" onClick={() => onCurrentPage((pre) => (pre < totalPage ? pre + 1 : pre))}>
                <FiChevronRight size={18} />
            </div>
        </div>
    );
};

export default Pagination;
