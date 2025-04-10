import React from 'react';

const EnergySavings = () => {
    return (
        <div>
            <div className="border-account-div">
                <h5 className="mb-3 text-decoration-underline">KÍCH HOẠT NĂNG LƯỢNG HOÀN ĐIỂM TIẾT KIỆM</h5>
                <form className="d-flex flex-column gap-3">
                    <div className="input-item-column">
                        <label htmlFor="ener">
                            Nhập số điểm <span style={{ color: 'red' }}>*</span>
                        </label>
                        <input
                            type="text"
                            id="ener"
                            placeholder="Về ví hoa hồng (hoàn lại 30%)"
                            className="input-decor"
                        />
                    </div>
                    <div className="d-flex align-items-center gap-1">
                        <input type="checkbox" name="" id="checkener" required />
                        <label htmlFor="checkener">
                            <b>Tôi đồng ý</b>
                        </label>
                    </div>
                    <button type="submit" className="button-update" style={{ width: 'fit-content' }}>
                        <b>Chuyển điểm</b>
                    </button>
                </form>
            </div>
        </div>
    );
};

export default EnergySavings;
