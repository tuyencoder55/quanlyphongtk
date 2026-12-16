import React, { useMemo } from 'react'
import TimesheetCell from './TimesheetCell'

export default function TimesheetGrid({ 
  period, 
  days, 
  employees, 
  entries, 
  leaveTypes = [],
  department = { code: 'TK', nameVi: 'THIẾT KẾ', nameZh: '设计部', label: 'Phòng Thiết Kế' },
  canEdit, 
  onSaveCell,
  onOpenLeaveConfig
}) {
  // Tạo map nhanh để truy vấn ô: `${employee_id}_${row_type}_${day}` -> entry
  const entryMap = useMemo(() => {
    const map = new Map()
    entries.forEach((e) => {
      const key = `${e.employee_id}_${e.row_type}_${e.day}`
      map.set(key, e)
    })
    return map
  }, [entries])

  // Tạo map nhanh để tra cứu thuộc tính loại phép (is_paid, color, ...)
  const leaveTypeMap = useMemo(() => {
    const map = new Map()
    leaveTypes.forEach((lt) => {
      map.set(lt.code, lt)
    })
    return map
  }, [leaveTypes])

  // Tính toán tổng cột cho từng nhân viên
  const employeeTotals = useMemo(() => {
    const totals = new Map()

    employees.forEach((emp) => {
      let workWeekday = 0
      let workSunday = 0
      let otWeekday = 0
      let otSunday = 0

      days.forEach((d) => {
        // Dòng đi làm (work)
        const workEntry = entryMap.get(`${emp.id}_work_${d.day}`)
        const workHours = Number(workEntry?.value_hours || 0)
        const leaveCode = workEntry?.leave_code
        const leaveHours = Number(workEntry?.leave_hours || 0)

        // Quy tắc tính công: tra cứu theo danh mục loại phép động
        // Nếu loại phép có is_paid === true thì tính giờ phép vào tổng ngày thường
        const targetLeaveType = leaveCode ? leaveTypeMap.get(leaveCode) : null
        const isPaid = targetLeaveType ? targetLeaveType.is_paid : (leaveCode === 'PN')
        const paidLeaveHours = isPaid ? leaveHours : 0
        const totalDayWork = workHours + paidLeaveHours

        if (d.isSunday) {
          workSunday += workHours
        } else {
          workWeekday += totalDayWork
        }

        // Dòng tăng ca (overtime)
        const otEntry = entryMap.get(`${emp.id}_overtime_${d.day}`)
        const otHours = Number(otEntry?.value_hours || 0)

        if (d.isSunday) {
          otSunday += otHours
        } else {
          otWeekday += otHours
        }
      })

      totals.set(emp.id, {
        workWeekday,
        workSunday,
        otWeekday,
        otSunday,
      })
    })

    return totals
  }, [employees, days, entryMap, leaveTypeMap])

  return (
    <div className="print-area w-full bg-card border border-border/80 rounded-2xl shadow-xl overflow-hidden flex flex-col">
      {/* HEADER DÀNH RIÊNG CHO BẢN IN A4 (Ẩn trên Web, Hiện khi In) */}
      <div className="hidden print:block mb-1 text-black">
        <div className="flex items-end justify-between border-b pb-1 border-black">
          <div className="text-[9pt] font-bold uppercase tracking-tight">
            BỘ PHẬN: <span className="underline">{department?.nameVi || 'THIẾT KẾ'}</span> ({department?.nameZh || '设计部'})
          </div>
          <div className="text-[12pt] font-extrabold uppercase tracking-wider text-center flex-1">
            BẢNG CHẤM CÔNG THÁNG {String(period.month).padStart(2, '0')}/{period.year}
          </div>
          <div className="text-[8pt] text-right font-semibold">
            (Kỳ: {days.length} ngày)
          </div>
        </div>
      </div>

      {/* Tiêu đề & chú thích gọn 1 dòng (Chỉ hiển thị trên màn hình Web, Ẩn khi In) */}
      <div className="print:hidden px-3 py-1.5 border-b border-border/70 bg-secondary/40 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs">
          <span className="font-bold text-foreground">
            <span className="text-primary">{department?.nameVi || 'THIẾT KẾ'}</span>
            <span className="text-muted-foreground ml-1 font-normal">({department?.nameZh || '设计部'})</span>
          </span>
          <span className="text-border">|</span>
          <span className="text-muted-foreground font-medium tabular-nums">
            Tháng {String(period.month).padStart(2, '0')}/{period.year} ({days.length} ngày)
          </span>
        </div>

        {/* Chú thích màu mã nghỉ động gọn */}
        <div className="flex flex-wrap items-center gap-2.5 text-[11px]">
          {leaveTypes.map((lt) => (
            <div key={lt.code} className="flex items-center gap-1" title={`${lt.name} ${lt.is_paid ? '(tính 8h công)' : '(không công)'}`}>
              <span 
                className="min-w-[20px] px-1 h-4 rounded text-white flex items-center justify-center text-[11px] font-bold leading-none"
                style={{ backgroundColor: lt.color || '#e11d48' }}
              >
                {lt.code}
              </span>
              <span className="text-muted-foreground hidden xl:inline">
                {lt.name}
              </span>
            </div>
          ))}
          <div className="flex items-center gap-1">
            <span className="w-3 h-3 rounded bg-sky-500/25 border border-sky-500/50" />
            <span className="text-muted-foreground">CN</span>
          </div>
        </div>
      </div>

      {/* Lưới Bảng Chấm Công: Cố định hàng tiêu đề ngày & cột họ tên khi cuộn */}
      <div className="overflow-x-auto overflow-y-auto max-h-[calc(100vh-165px)] print:max-h-none print:overflow-visible">
        <table className="w-full border-collapse text-xs select-none">
          {/* HEADER BẢNG CỐ ĐỊNH */}
          <thead className="sticky top-0 z-30 bg-secondary shadow-sm">
            {/* Header Dòng 1: Số Ngày */}
            <tr className="border-b border-border/80 text-muted-foreground text-[11px]">
              {/* Cột Cố Định Bên Trái: Desktop ghim cả 3 cột, Mobile chỉ ghim Họ Tên để chừa chỗ vuốt ngày */}
              <th rowSpan={3} className="col-stt md:sticky md:left-0 md:z-40 bg-secondary border-r border-border/80 px-1 py-1 w-10 md:w-12 text-center font-bold">
                <div>STT</div>
                <div className="text-[10px] print:text-[5pt] text-muted-foreground/70 font-normal leading-tight">序号</div>
              </th>
              <th rowSpan={3} className="col-code md:sticky md:left-12 md:z-40 bg-secondary border-r border-border/80 px-1 py-1 w-20 md:w-24 text-center font-bold">
                <div>MÃ SỐ</div>
                <div className="text-[10px] print:text-[5pt] text-muted-foreground/70 font-normal leading-tight">编号</div>
              </th>
              <th rowSpan={3} className="col-name sticky left-0 md:left-36 z-40 bg-secondary border-r-2 border-border px-2 py-1 min-w-[120px] md:w-44 text-left print:text-center font-bold">
                <div>HỌ TÊN</div>
                <div className="text-[10px] print:text-[5pt] text-muted-foreground/70 font-normal leading-tight">越南姓名</div>
              </th>
              <th rowSpan={3} className="col-type border-r border-border/80 px-1 py-1 w-14 text-center font-bold">
                <div>LOẠI</div>
                <div className="text-[10px] print:text-[5pt] text-muted-foreground/70 font-normal leading-tight">班次</div>
              </th>

              {/* Các Cột Ngày */}
              {days.map((d) => (
                <th
                  key={d.day}
                  className={`col-day border-r border-border/60 px-0.5 py-0.5 text-center min-w-[32px] font-bold tabular-nums ${
                    d.isSunday 
                      ? 'bg-sky-600 text-white font-extrabold print-sunday-hdr' 
                      : 'text-foreground'
                  }`}
                >
                  {d.dayFormatted}
                </th>
              ))}

              {/* 2 Cột Tổng Bên Phải */}
              <th
                rowSpan={2}
                className="col-total-w border-r border-border/80 px-1 py-0.5 text-center min-w-[66px] bg-rose-700 text-white font-bold print-total-weekday-hdr leading-tight text-[11px] print:text-[6pt]"
              >
                Tổng Ngày Thường
              </th>
              <th
                rowSpan={2}
                className="col-total-s px-1 py-0.5 text-center min-w-[60px] bg-sky-600 text-white font-bold print-total-sunday-hdr leading-tight text-[11px] print:text-[6pt]"
              >
                Tổng ngày CN
              </th>
            </tr>

            {/* Header Dòng 2: Thứ Tiếng Trung (星期...) */}
            <tr className="border-b border-border/60 text-[10px] print:text-[5pt]">
              {days.map((d) => (
                <th
                  key={d.day}
                  className={`col-day border-r border-border/60 px-0.5 py-0.5 text-center ${
                    d.isSunday 
                      ? 'bg-sky-500 text-white font-semibold print-sunday-hdr' 
                      : 'text-muted-foreground/80'
                  }`}
                >
                  <div className="leading-tight">
                    <div className="print:text-[4pt]">星期</div>
                    <div>{d.zh.replace('星期', '')}</div>
                  </div>
                </th>
              ))}
            </tr>

            {/* Header Dòng 3: Thứ Tiếng Việt (T2...CN) */}
            <tr className="border-b border-border/80 text-[11px] print:text-[6pt] font-bold">
              {days.map((d) => (
                <th
                  key={d.day}
                  className={`col-day border-r border-border/60 px-0.5 py-0.5 text-center ${
                    d.isSunday 
                      ? 'bg-sky-500 text-white font-bold print-sunday-hdr' 
                      : 'text-foreground'
                  }`}
                >
                  {d.vi}
                </th>
              ))}
              <th className="col-total-w border-r border-border/80 py-0.5 text-[10px] print:text-[5.5pt] text-center bg-rose-800/80 text-white print-total-weekday-hdr">
                平时合计
              </th>
              <th className="col-total-s py-0.5 text-[10px] print:text-[5.5pt] text-center bg-sky-700/80 text-white print-total-sunday-hdr">
                周日合计
              </th>
            </tr>
          </thead>

          {/* DỮ LIỆU TỪNG NHÂN VIÊN */}
          <tbody className="divide-y divide-border/60 font-sans">
            {employees.length === 0 ? (
              <tr>
                <td colSpan={days.length + 6} className="py-12 text-center text-muted-foreground">
                  Chưa có nhân viên nào thuộc {department?.label || 'bộ phận này'} trong kỳ chấm công. Vui lòng vào mục Quản Lý Nhân Viên để phân loại hoặc thêm nhân sự.
                </td>
              </tr>
            ) : (
              employees.map((emp, index) => {
                const totals = employeeTotals.get(emp.id) || {
                  workWeekday: 0,
                  workSunday: 0,
                  otWeekday: 0,
                  otSunday: 0,
                }

                const isAltRow = index % 2 === 1
                const stickyBg = isAltRow ? 'bg-slate-50 dark:bg-[#0d1424]' : 'bg-card'
                const rowBandBg = isAltRow ? 'bg-slate-50/70 dark:bg-secondary/20' : ''

                return (
                  <React.Fragment key={emp.id}>
                    {/* HÀNG 1: ĐI LÀM (work - 上班) — Đường kẻ ngăn cách giữa các nhân viên đậm rõ ràng */}
                    <tr className={`hover:bg-secondary/40 transition-colors ${rowBandBg} ${
                      index === 0
                        ? 'border-t border-border'
                        : 'border-t-2 border-slate-400/90 dark:border-slate-500/80'
                    }`}>
                      {/* STT */}
                      <td
                        rowSpan={2}
                        className={`col-stt md:sticky md:left-0 md:z-20 ${stickyBg} border-r border-border/80 px-1 text-center font-bold tabular-nums text-foreground text-xs print:text-[6.5pt]`}
                      >
                        {index + 1}
                      </td>

                      {/* Mã Số */}
                      <td
                        rowSpan={2}
                        className={`col-code md:sticky md:left-12 md:z-20 ${stickyBg} border-r border-border/80 px-1 text-center font-mono tabular-nums font-bold text-foreground print-emp-code text-xs print:text-[6.5pt]`}
                      >
                        {emp.employee_code}
                      </td>

                      {/* Họ Tên: Tiếng Việt trên, Chữ Hán dưới */}
                      <td
                        rowSpan={2}
                        className={`col-name sticky left-0 md:left-36 z-20 ${stickyBg} border-r-2 border-border px-2 py-0.5 text-center`}
                      >
                        <div className="flex flex-col items-center justify-center">
                          <span className="font-bold text-foreground tracking-tight text-xs print-emp-name leading-tight">
                            {emp.full_name}
                          </span>
                          {emp.chinese_name && (
                            <span className="text-[11px] text-muted-foreground font-medium print-emp-zh leading-tight">
                              {emp.chinese_name}
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Nhãn hàng: 上班 (Công) */}
                      <td className="col-type border-r border-border/80 px-0.5 py-0.5 text-center font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-500/5 print-row-work text-[11px] print:text-[6.5pt]">
                        上班
                      </td>

                      {/* Các ô ngày hàng Đi làm */}
                      {days.map((d) => {
                        const entry = entryMap.get(`${emp.id}_work_${d.day}`)
                        return (
                          <td
                            key={d.day}
                            className={`col-day border-r border-border/50 p-0 text-center ${
                              d.isSunday ? 'bg-sky-500/10 print-sunday-cell' : ''
                            }`}
                          >
                            <TimesheetCell
                              entry={entry}
                              employeeId={emp.id}
                              employeeName={emp.full_name}
                              employeeCode={emp.employee_code}
                              periodId={period.id}
                              rowType="work"
                              day={d.day}
                              isSunday={d.isSunday}
                              leaveTypes={leaveTypes}
                              canEdit={canEdit}
                              onSave={onSaveCell}
                              onOpenLeaveConfig={onOpenLeaveConfig}
                            />
                          </td>
                        )
                      })}

                      {/* Tổng Hàng 1: Ngày thường & Ngày CN */}
                      <td className="col-total-w border-r border-border/80 px-1 text-center font-bold tabular-nums text-rose-700 dark:text-rose-300 bg-rose-500/10 print-total-weekday-cell text-xs print:text-[6.5pt]">
                        {totals.workWeekday > 0 ? totals.workWeekday : 0}
                      </td>
                      <td className="col-total-s px-1 text-center font-bold tabular-nums text-sky-700 dark:text-sky-300 bg-sky-500/10 print-total-sunday-cell text-xs print:text-[6.5pt]">
                        {totals.workSunday > 0 ? totals.workSunday : 0}
                      </td>
                    </tr>

                    {/* HÀNG 2: TĂNG CA (overtime - 加班) — Đường kẻ nhẹ bên trong cùng 1 nhân viên */}
                    <tr className={`hover:bg-secondary/40 transition-colors ${rowBandBg} border-t border-border/35`}>
                      {/* Nhãn hàng: 加班 (Tăng ca) */}
                      <td className="col-type border-r border-border/80 px-0.5 py-0.5 text-center font-bold text-sky-700 dark:text-sky-400 bg-sky-500/5 print-row-ot text-[11px] print:text-[6.5pt]">
                        加班
                      </td>

                      {/* Các ô ngày hàng Tăng ca */}
                      {days.map((d) => {
                        const entry = entryMap.get(`${emp.id}_overtime_${d.day}`)
                        return (
                          <td
                            key={d.day}
                            className={`col-day border-r border-border/50 p-0 text-center ${
                              d.isSunday ? 'bg-sky-500/10 print-sunday-cell' : ''
                            }`}
                          >
                            <TimesheetCell
                              entry={entry}
                              employeeId={emp.id}
                              employeeName={emp.full_name}
                              employeeCode={emp.employee_code}
                              periodId={period.id}
                              rowType="overtime"
                              day={d.day}
                              isSunday={d.isSunday}
                              leaveTypes={leaveTypes}
                              canEdit={canEdit}
                              onSave={onSaveCell}
                              onOpenLeaveConfig={onOpenLeaveConfig}
                            />
                          </td>
                        )
                      })}

                      {/* Tổng Hàng 2: Tăng ca thường & Tăng ca CN */}
                      <td className="col-total-w border-r border-border/80 px-1 text-center font-bold tabular-nums text-rose-700 dark:text-rose-300 bg-rose-500/10 print-total-weekday-cell text-xs print:text-[6.5pt]">
                        {totals.otWeekday > 0 ? totals.otWeekday : 0}
                      </td>
                      <td className="col-total-s px-1 text-center font-bold tabular-nums text-sky-700 dark:text-sky-300 bg-sky-500/10 print-total-sunday-cell text-xs print:text-[6.5pt]">
                        {totals.otSunday > 0 ? totals.otSunday : 0}
                      </td>
                    </tr>
                  </React.Fragment>
                )
              })
            )}
          </tbody>
        </table>
      </div>

      {/* CHÂN TRANG CHỮ KÝ DÀNH CHO BẢN IN A4 (Ẩn trên Web, Hiện khi In) */}
      <div className="hidden print:grid grid-cols-3 text-center text-[8pt] font-bold mt-3 pt-2 text-black">
        <div>
          <div>Người lập biểu</div>
          <div className="text-[7pt] text-slate-600 font-normal">制表人</div>
          <div className="h-8"></div>
          <div className="text-[7.5pt] font-normal">............................................</div>
        </div>
        <div>
          <div>Quản lý bộ phận</div>
          <div className="text-[7pt] text-slate-600 font-normal">部门主管</div>
          <div className="h-8"></div>
          <div className="text-[7.5pt] font-normal">............................................</div>
        </div>
        <div>
          <div>Giám đốc duyệt</div>
          <div className="text-[7pt] text-slate-600 font-normal">总经理审批</div>
          <div className="h-8"></div>
          <div className="text-[7.5pt] font-normal">............................................</div>
        </div>
      </div>
    </div>
  )
}

