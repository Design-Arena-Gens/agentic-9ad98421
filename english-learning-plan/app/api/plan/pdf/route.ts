import PDFDocument from "pdfkit";
import {
  alphabetGuidance,
  coreVocabulary,
  essentialPhrases,
  grammarRoadmap,
  pronunciationRules,
  studyPhases,
  weeklyPlan,
} from "@/data/plan";
import { NextResponse } from "next/server";

type PDFDocumentType = InstanceType<typeof PDFDocument>;

function addTitle(doc: PDFDocumentType, text: string) {
  doc.font("Helvetica-Bold").fontSize(22).fillColor("#0f172a").text(text, {
    align: "left",
  });
  doc.moveDown();
}

function addSubtitle(doc: PDFDocumentType, text: string) {
  doc.font("Helvetica-Bold").fontSize(16).fillColor("#1e293b").text(text);
  doc.moveDown(0.5);
}

function addParagraph(doc: PDFDocumentType, text: string) {
  doc.font("Helvetica").fontSize(11).fillColor("#111827").text(text, {
    align: "left",
  });
  doc.moveDown(0.5);
}

function addBulletList(doc: PDFDocumentType, items: string[], bullet = "•") {
  doc.font("Helvetica").fontSize(11).fillColor("#111827");
  items.forEach((item) => {
    doc.text(`${bullet} ${item}`, { indent: 10 });
  });
  doc.moveDown(0.5);
}

export async function GET() {
  const doc = new PDFDocument({
    size: "A4",
    margin: 40,
    info: {
      Title: "English for Construction & Warehouse — 12 Week Roadmap",
      Author: "Agentic Learning Planner",
      Subject: "English learning guide up to CEFR B2",
    },
  });

  const buffers: Buffer[] = [];
  doc.on("data", (chunk) => buffers.push(chunk));

  const stream = new Promise<Buffer>((resolve, reject) => {
    doc.on("end", () => resolve(Buffer.concat(buffers)));
    doc.on("error", (error) => reject(error));
  });

  addTitle(
    doc,
    "Интенсивный путь к английскому B2 за 12 недель для строительной сферы и складов"
  );
  addParagraph(
    doc,
    "Пошаговый план охватывает звукоречь, базовую и продвинутую грамматику, профессиональный словарь и практику для работы в Великобритании. Ежедневные занятия: 90–120 минут, 5 дней в неделю, с повторением в выходные."
  );

  addSubtitle(doc, "Структура обучения");
  studyPhases.forEach((phase) => {
    doc
      .font("Helvetica-Bold")
      .fontSize(13)
      .fillColor("#0f172a")
      .text(`${phase.duration} — ${phase.title}`);
    doc.moveDown(0.2);
    addBulletList(doc, phase.focus, "–");
    doc.font("Helvetica-Bold").fontSize(12).fillColor("#1d4ed8").text("Компетенции:");
    addBulletList(doc, phase.competencies, "▹");
    doc.moveDown(0.3);
  });

  doc.addPage();

  addSubtitle(doc, alphabetGuidance.title);
  addParagraph(doc, alphabetGuidance.description);
  alphabetGuidance.letters.forEach((letter) => {
    doc
      .font("Helvetica-Bold")
      .fontSize(12)
      .fillColor("#0f172a")
      .text(letter.letter);
    doc
      .font("Helvetica")
      .fontSize(11)
      .fillColor("#111827")
      .text(letter.sound);
    doc
      .font("Helvetica-Oblique")
      .fontSize(10)
      .fillColor("#334155")
      .text(letter.tips);
    doc.moveDown(0.5);
  });

  addSubtitle(doc, "Ключевые правила произношения");
  pronunciationRules.forEach((rule) => {
    addParagraph(doc, `• ${rule}`);
  });

  doc.addPage();

  addSubtitle(doc, "Грамматический маршрут");
  grammarRoadmap.forEach((stage) => {
    doc
      .font("Helvetica-Bold")
      .fontSize(12)
      .fillColor("#1e293b")
      .text(stage.stage);
    addBulletList(doc, stage.topics, "◆");
  });

  addSubtitle(doc, "Недельный план (12 недель)");
  weeklyPlan.forEach((week) => {
    doc
      .font("Helvetica-Bold")
      .fontSize(12)
      .fillColor("#0f172a")
      .text(`Неделя ${week.week}`);
    doc.font("Helvetica-Bold").fontSize(11).fillColor("#1e293b").text("Цели:");
    addBulletList(doc, week.objectives);
    doc.font("Helvetica-Bold").fontSize(11).fillColor("#1e293b").text("Практика:");
    addBulletList(doc, week.practice, "→");
    doc
      .font("Helvetica-Bold")
      .fontSize(11)
      .fillColor("#1d4ed8")
      .text(`Контроль: ${week.assessment}`);
    doc.moveDown(0.7);
  });

  doc.addPage();

  addSubtitle(doc, "20 ключевых слов");
  coreVocabulary.forEach(({ word, translation }) => {
    doc
      .font("Helvetica-Bold")
      .fontSize(12)
      .fillColor("#0f172a")
      .text(word);
    doc
      .font("Helvetica")
      .fontSize(11)
      .fillColor("#111827")
      .text(translation);
    doc.moveDown(0.3);
  });

  addSubtitle(doc, "10 необходимых фраз");
  essentialPhrases.forEach(({ phrase, translation }) => {
    doc
      .font("Helvetica-Bold")
      .fontSize(12)
      .fillColor("#0f172a")
      .text(phrase);
    doc
      .font("Helvetica")
      .fontSize(11)
      .fillColor("#111827")
      .text(translation);
    doc.moveDown(0.4);
  });

  addSubtitle(doc, "Советы для достижения результата");
  addBulletList(doc, [
    "Практикуйтесь 5 дней в неделю (90–120 мин) и 1–2 раза повторяйте материал в выходные.",
    "Используйте ресурсы: BBC Learning English, British Council, Real English Conversations, WorkSafeBC.",
    "Ведите дневник успехов: фиксируйте новые слова, выражения и достижения каждую неделю.",
    "Еженедельно записывайте голос, оценивайте произношение и сравнивайте с целевыми образцами.",
    "Найдите наставника или коллегу из Великобритании для диалогов и обратной связи.",
  ]);

  doc.end();

  const pdfBuffer = await stream;
  const pdfBytes = new Uint8Array(
    pdfBuffer.buffer.slice(pdfBuffer.byteOffset, pdfBuffer.byteOffset + pdfBuffer.byteLength)
  );

  return new NextResponse(pdfBytes as any, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": "attachment; filename=english-construction-plan.pdf",
      "Content-Length": pdfBytes.byteLength.toString(),
      "Cache-Control": "no-store",
    },
  });
}
