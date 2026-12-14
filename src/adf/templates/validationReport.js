import {
  doc,
  panel,
  paragraph,
  statusNode,
  strongText,
  table,
  tableCell,
  tableHeader,
  tableRow,
  text,
} from '../nodes.js';

const HEADER_BG = '#deebff';

const TEST_COLUMNS = [
  { label: 'NO.', width: [66] },
  { label: 'TEST STEPS', width: [270] },
  { label: 'RESULT (VERIFY STATEMENT)', width: [168] },
  { label: 'PASS/FAIL', width: [168] },
  { label: 'COMMENT', width: [168] },
];

function buildTestSection(sectionTitle, { statusText = 'PASS/FAIL?', statusColor = 'yellow' } = {}) {
  const headerRow = tableRow(
    ...TEST_COLUMNS.map((col) =>
      tableHeader([paragraph(strongText(col.label))], {
        colwidth: col.width,
        background: HEADER_BG,
      })
    )
  );

  const blankRow = tableRow(
    tableCell([paragraph()], { colwidth: [66] }),
    tableCell([paragraph()], { colwidth: [270] }),
    tableCell([paragraph()], { colwidth: [168] }),
    tableCell(
      [paragraph([statusNode(statusText, statusColor, ''), text(' ')])],
      { colwidth: [168] }
    ),
    tableCell([paragraph()], { colwidth: [168] })
  );

  return [
    panel('note', paragraph(text(sectionTitle))),
    table([headerRow, blankRow]),
  ];
}

export default {
  id: 'validationReport',
  label: 'Validation Tester Notes',
  description: 'Adds Configuration table plus QA, Engineering, and Regression test tables.',
  build: ({
    configRows = [
      'CORE VERSION',
      'OPERATING SYSTEM',
      '3D PARTY SOFTWARE VERSION ',
      'CORE CONFIGURATION',
    ],
  } = {}) => {
    const configTableRows = configRows.map((rowLabel) =>
      tableRow(
        tableCell([paragraph(text(rowLabel))], {
          colwidth: [264],
          background: HEADER_BG,
        }),
        tableCell([paragraph()], {
          colwidth: [1218],
        })
      )
    );

    return doc(
      panel('note', paragraph(text('Configuration'))),
      table(configTableRows),
      ...buildTestSection('QA Tests'),
      ...buildTestSection('QA (Engineering Tests)'),
      ...buildTestSection('QA (Regression Tests)')
    );
  },
};