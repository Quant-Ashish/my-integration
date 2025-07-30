import { OrgChart } from 'd3-org-chart';

let chart;

export function renderOrgChart(container, data) {
  if (!chart) {
    chart = new OrgChart();
  }

  chart
    .container(container)
    .data(data)
    .nodeWidth(() => 150)
    .nodeHeight(() => 200)
    .childrenMargin(() => 40)
    .compactMarginBetween(() => 35)
    .compactMarginPair(() => 30)
    .nodeContent((d) => `
        <div style="width:150px;height:200px;border-radius:10px;overflow:hidden;border:1px solid #ccc;font-family:Arial,sans-serif;">
          <div style="height:5px;background-color:#8B0000;width:100%;"></div>
          <div style="padding:10px;">
            <div style="font-size:14px;color:#555;margin-top:10px">Employee ID:</div>
            <div style="font-size:14px;font-weight:600;margin-top:4px;color:#042449;">${d.data.employeeId}</div>
            <div style="font-size:14px;color:#555;margin-top:10px">Name:</div>
            <div style="font-size:14px;font-weight:600;margin-top:4px;color:#042449;">${d.data.name}</div>
            <div style="font-size:14px;color:#555;margin-top:10px">Position:</div>
            <div style="font-size:14px;font-weight:600;margin-top:4px;color:#042449;">${d.data.position}</div>
          </div>
        </div>`)
    .render();
}
