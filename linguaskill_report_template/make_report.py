#!/usr/bin/env python3
"""Creates the editable (fillable) Linguaskill Writing + Speaking report templates.

Usage (from the project root):  python3 linguaskill_report_template/make_report.py
Needs:  pip3 install --user "reportlab==4.2.5"   (reportlab 5 needs Python 3.10+)

Output: two PDFs in this folder, one per level (B1, B2 and C1). Every box, tick box and drop-down
is a form field, so the PDF can be filled in and saved in Adobe Acrobat, Preview, Chrome or Edge.
Edit the DESCRIPTORS dictionary below to change a can-do statement, then run the script again.
"""
import os
from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor, white, black
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import Paragraph
from reportlab.pdfgen import canvas

HERE = os.path.dirname(os.path.abspath(__file__))
LOGO = os.path.join(HERE, '..', 'shared', 'img', 'smart-online-logo.png')

W, H = A4
M = 36                       # page margin
CW = W - 2 * M               # content width

# Palette: #ff0000 red, #ff4643 coral, #b60025 crimson, #88004c plum, #65006e purple, #64009d violet.
# DUSK = header band, labels and tick-box borders (purple); ROSE = Writing bar (crimson); LAV = Speaking bar (plum);
# CORAL = header stripe; RED and VIOLET are used for small accents.
DUSK, LAV, ROSE, CORAL, RED, VIOLET = map(HexColor, ['#65006E', '#88004C', '#B60025', '#FF4643', '#FF0000', '#64009D'])
INK = HexColor('#2A1030')
GRID = HexColor('#D9C3D6')
SOFT = HexColor('#FAF1F4')
LAV_SOFT = HexColor('#EFE3F3')

# ----------------------------------------------------------------------------------------------
# Can-do descriptors, grouped by Cambridge Linguaskill assessment criteria.
# ----------------------------------------------------------------------------------------------
WRITING_CRITERIA = ['Content', 'Communicative achievement', 'Organisation', 'Language']
SPEAKING_CRITERIA = ['Grammar and vocabulary', 'Discourse management', 'Pronunciation', 'Interactive communication']

DESCRIPTORS = {
    'B1': {
        'Writing': [
            ('Content', 'Can write straightforward connected texts on familiar topics, linking short elements into a linear sequence.'),
            ('Content', 'Can write short, simple essays on familiar topics, giving the main ideas and a few supporting details.'),
            ('Communicative achievement', 'Can write personal emails describing experiences and impressions, giving simple reasons and opinions.'),
            ('Communicative achievement', 'Can convey information and ideas on concrete topics, and ask about or explain a problem with reasonable precision.'),
            ('Organisation', 'Can use common linking words (and, but, because, then) to connect sentences into a clear sequence.'),
            ('Organisation', 'Can organise a text into simple paragraphs with a beginning, a middle and an end.'),
            ('Language', 'Can use everyday vocabulary and simple grammar with reasonable accuracy; errors occur but the meaning is clear.'),
            ('Language', 'Can spell and punctuate common words accurately enough to be followed most of the time.'),
        ],
        'Speaking': [
            ('Grammar and vocabulary', 'Can use simple structures and everyday vocabulary to talk about familiar topics; errors occur but the meaning is clear.'),
            ('Grammar and vocabulary', 'Can use a reasonable range of everyday vocabulary to deal with most routine situations.'),
            ('Discourse management', 'Can give straightforward descriptions and explain the main points of an idea, briefly giving reasons for opinions and plans.'),
            ('Discourse management', 'Can link a series of shorter, separate items into a connected, linear sequence of points.'),
            ('Pronunciation', 'Is clearly intelligible even if a foreign accent is evident and occasional mispronunciations occur.'),
            ('Pronunciation', 'Can be understood with occasional repetition; stress and intonation are generally appropriate.'),
            ('Interactive communication', 'Can enter unprepared into conversation on familiar topics and keep going, even if pauses to plan and repair are evident.'),
            ('Interactive communication', 'Can ask for and give simple opinions and reasons, and check understanding when needed.'),
        ],
    },
    'B2': {
        'Writing': [
            ('Content', 'Can write clear, detailed texts on a range of subjects, developing an argument with reasons, examples and the advantages and disadvantages of options.'),
            ('Content', 'Can synthesise and evaluate information from a number of sources and relate it to the topic.'),
            ('Communicative achievement', 'Can write emails, reports and essays in a register suitable for the reader, conveying the key points.'),
            ('Communicative achievement', 'Can express degrees of emotion and highlight the personal significance of events and experiences.'),
            ('Organisation', 'Can use a range of linking words to show clearly the relationships between ideas.'),
            ('Organisation', 'Can write a clear introduction, develop points in logical paragraphs and finish with a suitable conclusion.'),
            ('Language', 'Has a good range of vocabulary and grammar, with few errors that do not cause misunderstanding.'),
            ('Language', 'Can use a variety of structures and vocabulary, including some less common words, with few slips.'),
        ],
        'Speaking': [
            ('Grammar and vocabulary', 'Has enough range of language to express viewpoints, with a good command of grammar and few errors.'),
            ('Grammar and vocabulary', 'Can vary formulation to avoid frequent repetition; shows control of complex sentences, with occasional slips.'),
            ('Discourse management', 'Can give clear, detailed descriptions and presentations, expanding and supporting ideas with examples.'),
            ('Discourse management', 'Can use a variety of linking words efficiently to mark clearly the relationships between ideas.'),
            ('Pronunciation', 'Has clear, natural pronunciation and intonation that make the speech easy to follow.'),
            ('Pronunciation', 'Can use stress and intonation to support meaning, with only occasional mistakes that do not affect understanding.'),
            ('Interactive communication', 'Can interact with fluency and spontaneity; takes an active part in discussion, accounting for and sustaining views.'),
            ('Interactive communication', 'Can respond to other speakers, ask for clarification and keep the conversation going without strain.'),
        ],
    },
    'C1': {
        'Writing': [
            ('Content', 'Can write clear, well-structured texts on complex subjects, expanding and supporting points of view with subsidiary points, reasons and relevant examples.'),
            ('Content', 'Can underline the relevant salient issues and round off the text with an appropriate conclusion.'),
            ('Communicative achievement', 'Can express themselves with clarity and precision, relating to the reader flexibly and effectively.'),
            ('Communicative achievement', 'Can select a style and register appropriate to the reader and the purpose, in personal and professional writing.'),
            ('Organisation', 'Can produce well-organised, cohesive text with controlled use of organisational patterns, connectors and cohesive devices.'),
            ('Organisation', 'Can structure paragraphs and move between ideas smoothly.'),
            ('Language', 'Can use a wide range of vocabulary, including idiomatic expressions and collocations, with only occasional slips.'),
            ('Language', 'Maintains consistent grammatical control of complex language; errors are rare.'),
        ],
        'Speaking': [
            ('Grammar and vocabulary', 'Has a broad lexical repertoire, including idioms and collocations, and can overcome gaps with circumlocution.'),
            ('Grammar and vocabulary', 'Shows consistent grammatical control of complex language; errors are rare.'),
            ('Discourse management', 'Can produce clear, smoothly flowing, well-structured speech, with controlled use of organisational patterns, connectors and cohesive devices.'),
            ('Discourse management', 'Can give clear, detailed descriptions and develop complex subjects, rounding off with an appropriate conclusion.'),
            ('Pronunciation', 'Can vary intonation and place sentence stress correctly to express finer shades of meaning.'),
            ('Pronunciation', 'Pronunciation is clear and natural; a first-language accent does not cause difficulty.'),
            ('Interactive communication', 'Can express themselves fluently and spontaneously, almost effortlessly.'),
            ('Interactive communication', 'Can formulate ideas and opinions with precision and relate contributions skilfully to those of other speakers.'),
        ],
    },
}

# A1 and A2 Writing and Speaking descriptors (adapted from the CEFR).
DESCRIPTORS['A1'] = {
    'Writing': [
        ('Content', 'Can write simple, isolated phrases and sentences about themselves and familiar people.'),
        ('Content', 'Can fill in a form with personal details such as name, nationality and address.'),
        ('Communicative achievement', 'Can write a short, simple postcard or message, for example to send greetings.'),
        ('Communicative achievement', 'Can write short, simple notes giving basic personal information.'),
        ('Organisation', 'Can link words or groups of words with very basic linkers such as "and".'),
        ('Organisation', 'Can put simple sentences in a sensible order about a familiar topic.'),
        ('Language', 'Can use a very basic range of words and phrases related to personal details and concrete everyday situations.'),
        ('Language', 'Can copy and spell familiar words and short phrases; errors occur but the meaning is usually clear.'),
    ],
    'Speaking': [
        ('Grammar and vocabulary', 'Can use a very limited range of memorised words and simple phrases about themselves and everyday objects.'),
        ('Grammar and vocabulary', 'Can use basic grammar (to be, have got, present simple) with frequent errors; the message is usually understood.'),
        ('Discourse management', 'Can give simple personal information (name, age, where they live, likes) in short sentences.'),
        ('Discourse management', 'Can link words or groups of words with very basic linkers such as "and".'),
        ('Pronunciation', 'Can be understood when speaking slowly and clearly, although the accent is strong and errors are frequent.'),
        ('Pronunciation', 'Can pronounce a limited repertoire of familiar words and phrases so that they can be understood by a patient listener.'),
        ('Interactive communication', 'Can ask and answer simple questions on very familiar topics, with long pauses and repetition.'),
        ('Interactive communication', 'Can ask the other person to repeat or speak more slowly, and say when they do not understand.'),
    ],
}
DESCRIPTORS['A2'] = {
    'Writing': [
        ('Content', 'Can write a series of simple phrases and sentences about everyday topics such as family, living conditions and work.'),
        ('Content', 'Can write short, simple descriptions of events, past activities and personal experiences.'),
        ('Communicative achievement', 'Can write short, simple notes, messages and personal emails about matters of immediate need.'),
        ('Communicative achievement', 'Can write a very simple personal letter, for example to thank someone or invite a friend.'),
        ('Organisation', 'Can link sentences with simple connectors such as and, but and because.'),
        ('Organisation', 'Can order ideas in a simple sequence using first, then and after that.'),
        ('Language', 'Can use basic sentence patterns and common everyday vocabulary; errors occur but the meaning is clear.'),
        ('Language', 'Can spell most common words correctly and use basic punctuation (capital letters, full stops, commas).'),
    ],
    'Speaking': [
        ('Grammar and vocabulary', 'Can use simple structures correctly, but still makes basic mistakes; the meaning is usually clear.'),
        ('Grammar and vocabulary', 'Has enough vocabulary to deal with everyday situations and familiar topics.'),
        ('Discourse management', 'Can describe in simple terms family, living conditions, work and past activities as a list of short points.'),
        ('Discourse management', 'Can link groups of words with simple connectors such as and, but and because.'),
        ('Pronunciation', 'Is generally clear enough to be understood, but the accent is obvious and listeners may ask for repetition.'),
        ('Pronunciation', 'Can pronounce familiar words and short phrases clearly enough to be understood in routine situations.'),
        ('Interactive communication', 'Can handle short social exchanges and answer questions on familiar topics, although pauses and false starts are evident.'),
        ('Interactive communication', 'Can ask and answer questions about routine matters and ask for clarification.'),
    ],
}

# ----------------------------------------------------------------------------------------------
# Reading and Listening can-do descriptors (adapted from the CEFR).
# ----------------------------------------------------------------------------------------------
READING_CRITERIA = ['Main ideas', 'Specific information', 'Inference and attitude', 'Vocabulary and text organisation']
LISTENING_CRITERIA = ['Gist and main ideas', 'Specific detail', 'Following interaction', 'Attitude and inference']

DESCRIPTORS['B1']['Reading'] = [
    ('Main ideas', 'Can understand the main points of clear texts on familiar topics such as work, study and leisure.'),
    ('Main ideas', 'Can identify the main conclusions in clearly signalled texts that present an argument.'),
    ('Specific information', 'Can find specific, predictable information in everyday material such as emails, notices, timetables and adverts.'),
    ('Specific information', 'Can scan a longer text to find the detail needed to complete a task.'),
    ('Inference and attitude', 'Can recognise the feelings, wishes and opinions of the writer in personal texts and emails.'),
    ('Inference and attitude', 'Can follow the line of argument in a straightforward text, even if not every detail is clear.'),
    ('Vocabulary and text organisation', 'Can understand texts written in high-frequency everyday or job-related language.'),
    ('Vocabulary and text organisation', 'Can work out the meaning of some unfamiliar words from the context.'),
]
DESCRIPTORS['B2']['Reading'] = [
    ('Main ideas', 'Can read with a large degree of independence, adapting style and speed to different texts and purposes.'),
    ('Main ideas', 'Can understand the main ideas of complex texts on both concrete and abstract topics.'),
    ('Specific information', 'Can quickly identify the content and relevance of articles and reports to decide whether to read more closely.'),
    ('Specific information', 'Can locate and compare detailed information across several texts.'),
    ('Inference and attitude', 'Can understand articles and reports on contemporary problems in which writers adopt particular viewpoints.'),
    ('Inference and attitude', 'Can distinguish between fact and opinion and identify implied meaning.'),
    ('Vocabulary and text organisation', 'Has a broad active reading vocabulary, but may have some difficulty with less frequent idioms.'),
    ('Vocabulary and text organisation', 'Can follow how a text is organised and how ideas are linked across paragraphs.'),
]
DESCRIPTORS['C1']['Reading'] = [
    ('Main ideas', 'Can understand in detail lengthy, complex texts, whether or not they relate to their own area of speciality.'),
    ('Main ideas', 'Can read quickly and select the most relevant parts of long, demanding texts.'),
    ('Specific information', 'Can scan long texts for the specific detail needed, even under time pressure.'),
    ('Specific information', 'Can understand specialised articles outside their own field, using a dictionary only occasionally.'),
    ('Inference and attitude', 'Can understand finer points of attitude and implied opinion, including irony and tone.'),
    ('Inference and attitude', 'Can identify subtle differences in style and register, and the purpose of the writer.'),
    ('Vocabulary and text organisation', 'Has a good command of a broad vocabulary, including idiomatic expressions and colloquialisms.'),
    ('Vocabulary and text organisation', 'Can follow complex argument structure, including the way cohesive devices link ideas.'),
]

DESCRIPTORS['B1']['Listening'] = [
    ('Gist and main ideas', 'Can understand the main points of clear standard speech on familiar matters met at work, school or leisure.'),
    ('Gist and main ideas', 'Can understand the main points of simple recordings and radio news on familiar topics when speech is slow and clear.'),
    ('Specific detail', 'Can understand straightforward factual information about everyday or job-related topics, including specific details.'),
    ('Specific detail', 'Can follow clearly articulated directions, instructions and announcements.'),
    ('Following interaction', 'Can follow a conversation or discussion on familiar topics if the speakers talk clearly.'),
    ('Following interaction', 'Can follow the main points of an extended discussion, provided speech is clearly articulated in a standard accent.'),
    ('Attitude and inference', 'Can recognise common feelings and simple opinions in what people say.'),
    ('Attitude and inference', 'Can understand the purpose of the speakers in short, clear exchanges.'),
]
DESCRIPTORS['B2']['Listening'] = [
    ('Gist and main ideas', 'Can understand the main ideas of complex speech on both concrete and abstract topics in a standard dialect.'),
    ('Gist and main ideas', 'Can understand most radio documentaries and recordings in standard speech, and identify the speaker\'s mood and attitude.'),
    ('Specific detail', 'Can understand standard spoken language, live or recorded, on familiar and unfamiliar topics in personal, social, academic or work life.'),
    ('Specific detail', 'Can understand announcements and messages on concrete and abstract topics delivered at normal speed.'),
    ('Following interaction', 'Can follow extended speech and complex lines of argument, provided the topic is reasonably familiar.'),
    ('Following interaction', 'Can keep up with a lively discussion between speakers of the language.'),
    ('Attitude and inference', 'Can identify the speakers\' viewpoints and attitudes as well as the information content.'),
    ('Attitude and inference', 'Can understand implied meaning and the function of what is said.'),
]
DESCRIPTORS['C1']['Listening'] = [
    ('Gist and main ideas', 'Can understand enough to follow extended speech on abstract and complex topics beyond their own field.'),
    ('Gist and main ideas', 'Can follow most lectures, discussions and debates with relative ease.'),
    ('Specific detail', 'Can pick out specific detail in long talks and recordings, even when the structure is not clearly signalled.'),
    ('Specific detail', 'Can understand a wide range of recorded and broadcast audio, including some non-standard usage.'),
    ('Following interaction', 'Can follow extended speech even when it is not clearly structured and ideas are only implied.'),
    ('Following interaction', 'Can follow complex interactions between other speakers in group discussion and debate.'),
    ('Attitude and inference', 'Can identify finer points of detail, including implicit attitudes and relationships between speakers.'),
    ('Attitude and inference', 'Can recognise a wide range of idiomatic expressions and colloquialisms, and appreciate shifts in register.'),
]

SKILL_COLOR = {'Writing': ROSE, 'Speaking': LAV, 'Reading': VIOLET, 'Listening': RED}


BANDS = {
    'A1': {'label': 'Level A1', 'levels': ['A1'], 'levels_options': ['Below A1', 'A1', 'A1+ (upper A1)', 'A2'], 'scale': 'Linguaskill scale: A1 100-119  |  A2 120-139  |  B1 140-159'},
    'A2': {'label': 'Level A2', 'levels': ['A2'], 'levels_options': ['Below A2', 'A2', 'A2+ (upper A2)', 'B1'], 'scale': 'Linguaskill scale: A1 100-119  |  A2 120-139  |  B1 140-159'},
    'B1': {'label': 'Level B1', 'levels': ['B1'], 'levels_options': ['Below B1', 'B1', 'B1+ (upper B1)', 'B2']},
    'B2': {'label': 'Level B2', 'levels': ['B2'], 'levels_options': ['Below B1', 'B1', 'B2', 'B2+ (upper B2)', 'C1']},
    'C1': {'label': 'Level C1', 'levels': ['C1'], 'levels_options': ['Below B2', 'B2', 'B2+ (upper B2)', 'C1', 'C1+ (upper C1)', 'Above C1']},
}

STYLE = ParagraphStyle('d', fontName='Helvetica', fontSize=8.6, leading=10.6, textColor=INK)
STYLE_B = ParagraphStyle('c', parent=STYLE, fontName='Helvetica-Bold', fontSize=8.2, leading=10, textColor=DUSK)


def label(c, x, y, text, size=8, color=DUSK, bold=True):
    c.setFont('Helvetica-Bold' if bold else 'Helvetica', size)
    c.setFillColor(color)
    c.drawString(x, y, text)


def header(c, band, page, pages, accent, title):
    c.setFillColor(DUSK)
    c.rect(0, H - 76, W, 76, stroke=0, fill=1)
    c.setFillColor(CORAL)
    c.rect(0, H - 80, W, 4, stroke=0, fill=1)
    if os.path.exists(LOGO):
        c.drawImage(LOGO, M, H - 66, width=96, height=52, mask='auto', preserveAspectRatio=True)
    c.setFillColor(white)
    c.setFont('Helvetica-Bold', 15)
    c.drawRightString(W - M, H - 26, 'Linguaskill Short Course Preparation')
    c.drawRightString(W - M, H - 43, 'Formative Record')
    c.setFont('Helvetica', 9.5)
    c.drawRightString(W - M, H - 62, f'{title}')


def text_field(c, name, x, y, w, h, tooltip='', multiline=False, size=9):
    flags = 'multiline' if multiline else ''
    c.acroForm.textfield(name=name, tooltip=tooltip or name, x=x, y=y, width=w, height=h,
                         borderStyle='solid', borderColor=GRID, fillColor=white, textColor=INK,
                         forceBorder=True, fontName='Helvetica', fontSize=size, fieldFlags=flags, borderWidth=1)


def labelled_field(c, band, name, text, x, y, w, h=18, multiline=False):
    label(c, x, y + h + 3, text)
    text_field(c, f'{band}_{name}', x, y, w, h, tooltip=text, multiline=multiline)


def info_block(c, band, skill, y):
    """Name / date / teacher / class (first page only) are drawn by the caller; here: score + level."""
    return y


def section_bar(c, y, text, color):
    c.setFillColor(color)
    c.roundRect(M, y - 22, CW, 22, 4, stroke=0, fill=1)
    c.setFillColor(white)
    c.setFont('Helvetica-Bold', 11)
    c.drawString(M + 10, y - 15, text)
    return y - 22


def table(c, band, skill, rows_by_level, y, accent):
    """Draws the can-do table and returns the y below it."""
    col_crit, col_tick = 92, 46
    col_desc = CW - col_crit - 3 * col_tick
    x0 = M
    # header row
    hh = 18
    c.setFillColor(LAV_SOFT)
    c.rect(x0, y - hh, CW, hh, stroke=0, fill=1)
    c.setFillColor(INK)
    c.setFont('Helvetica-Bold', 8)
    c.drawString(x0 + 6, y - 12, 'Criterion')
    c.drawString(x0 + col_crit + 6, y - 12, 'Can-do descriptor')
    for i, t in enumerate(['Achieved', 'Partly', 'Not yet']):
        c.drawCentredString(x0 + col_crit + col_desc + col_tick * i + col_tick / 2, y - 12, t)
    y -= hh
    n = 0
    for level, rows in rows_by_level:
        if len(rows_by_level) > 1:
            c.setFillColor(accent)
            c.rect(x0, y - 15, CW, 15, stroke=0, fill=1)
            c.setFillColor(white)
            c.setFont('Helvetica-Bold', 8.5)
            c.drawString(x0 + 6, y - 11, f'{level} can do')
            y -= 15
        for crit, desc in rows:
            n += 1
            p = Paragraph(desc, STYLE)
            pw, ph = p.wrap(col_desc - 12, 100)
            rh = max(ph + 10, 30)
            c.setFillColor(SOFT if n % 2 else white)
            c.rect(x0, y - rh, CW, rh, stroke=0, fill=1)
            c.setStrokeColor(GRID)
            c.setLineWidth(.6)
            c.rect(x0, y - rh, CW, rh, stroke=1, fill=0)
            c.line(x0 + col_crit, y, x0 + col_crit, y - rh)
            c.line(x0 + col_crit + col_desc, y, x0 + col_crit + col_desc, y - rh)
            for i in (1, 2):
                c.line(x0 + col_crit + col_desc + col_tick * i, y, x0 + col_crit + col_desc + col_tick * i, y - rh)
            cp = Paragraph(crit, STYLE_B)
            cw_, ch_ = cp.wrap(col_crit - 10, 100)
            cp.drawOn(c, x0 + 5, y - (rh + ch_) / 2)
            p.drawOn(c, x0 + col_crit + 6, y - (rh + ph) / 2)
            for i, t in enumerate(['achieved', 'partly', 'notyet']):
                size = 13
                bx = x0 + col_crit + col_desc + col_tick * i + (col_tick - size) / 2
                c.acroForm.checkbox(name=f'{band}_{skill}_{level}_{n}_{t}', tooltip=f'{skill} {level}: {desc[:60]} ({t})',
                                    x=bx, y=y - (rh + size) / 2, size=size, buttonStyle='check', borderWidth=1,
                                    borderColor=DUSK, fillColor=white, textColor=INK, forceBorder=True, checked=False)
            y -= rh
    return y


def skill_page(c, band, skill, accent, page, pages, with_ids, fill=False, reserve=100):
    header(c, band, page, pages, accent, f'{skill} assessment')
    y = H - 96
    if with_ids:
        # Name, date, teacher, class
        gap = 12
        w2 = (CW - gap) / 2
        labelled_field(c, band, 'name', 'Student name', M, y - 20, w2 + 60)
        labelled_field(c, band, 'date', 'Date', M + w2 + 60 + gap, y - 20, w2 - 60)
        y -= 46
        labelled_field(c, band, 'teacher', 'Teacher', M, y - 20, w2 + 60)
        labelled_field(c, band, 'class', 'Class / group', M + w2 + 60 + gap, y - 20, w2 - 60)
        y -= 50
    else:
        gap = 12
        w2 = (CW - gap) / 2
        labelled_field(c, band, 'name2', 'Student name', M, y - 20, w2 + 60)
        labelled_field(c, band, 'date2', 'Date', M + w2 + 60 + gap, y - 20, w2 - 60)
        y -= 50
    y = section_bar(c, y, skill.upper(), accent)
    y -= 12
    # score and level row
    lv = BANDS[band]['levels_options']
    label(c, M, y + 2, 'Simulation score')
    text_field(c, f'{band}_{skill}_score', M + 82, y - 4, 62, 17, 'Simulation score')
    label(c, M + 160, y + 2, 'Level reached')
    c.acroForm.choice(name=f'{band}_{skill}_level', tooltip=f'{skill} level reached', value=lv[1] if False else ' ', options=[' '] + lv,
                      x=M + 232, y=y - 4, width=110, height=17, borderStyle='solid', borderColor=GRID, fillColor=white,
                      textColor=INK, forceBorder=True, fieldFlags='combo', fontName='Helvetica', fontSize=9)
    label(c, M + 362, y + 2, 'Target level')
    c.acroForm.choice(name=f'{band}_{skill}_target', tooltip=f'{skill} target level', value=' ', options=[' '] + lv,
                      x=M + 430, y=y - 4, width=CW - 430, height=17, borderStyle='solid', borderColor=GRID,
                      fillColor=white, textColor=INK, forceBorder=True, fieldFlags='combo', fontName='Helvetica', fontSize=9)
    y -= 24
    rows_by_level = [(lvl, DESCRIPTORS[lvl][skill]) for lvl in BANDS[band]['levels']]
    y = table(c, band, skill, rows_by_level, y, accent)
    y -= 12
    # strengths / next steps boxes
    # Strengths / next steps boxes: as tall as the page allows (room for 2-3 sentences), keeping `reserve` points free below
    box_h = min(160, max(110, int(y - 62 - reserve)))
    gap = 12
    w2 = (CW - gap) / 2
    label(c, M, y - 2, 'Strengths')
    text_field(c, f'{band}_{skill}_strengths', M, y - 6 - box_h, w2, box_h, f'{skill} strengths', multiline=True)
    label(c, M + w2 + gap, y - 2, 'Areas to improve / next steps')
    text_field(c, f'{band}_{skill}_next', M + w2 + gap, y - 6 - box_h, w2, box_h, f'{skill} next steps', multiline=True)
    y -= box_h + 14
    return y


def footer(c, band, extra=None):
    c.setStrokeColor(GRID)
    c.line(M, 46, W - M, 46)
    c.setFont('Helvetica', 7.4)
    c.setFillColor(HexColor('#5A5568'))
    c.drawString(M, 35, BANDS[band].get('scale', 'Linguaskill scale: B1 140-159  |  B2 160-179  |  C1 180+'))
    c.drawString(M, 25, 'Achieved = shown consistently  |  Partly = shown sometimes  |  Not yet = not shown')
    c.drawString(M, 15, 'Formative use: practice and feedback. It is not an official result from Cambridge English.')


def make(band, out=None, only=None):
    out = out or os.path.join(HERE, f'Linguaskill_Report_Writing_Speaking_{band}.pdf')
    c = canvas.Canvas(out, pagesize=A4, pageCompression=1)
    c.setTitle(f'Linguaskill report: Writing and Speaking ({BANDS[band]["label"]})')
    c.setAuthor('SMART ONLINE')
    c.setSubject('Editable Linguaskill assessment report with can-do descriptors')
    if only != 'speaking':
        skill_page(c, band, 'Writing', ROSE, 1, 2, True, fill=True, reserve=20)
        footer(c, band)
        c.showPage()
    if only != 'writing':
        y = skill_page(c, band, 'Speaking', LAV, 2, 2, False)
        label(c, M, y - 2, 'Overall comments')
        text_field(c, f'{band}_overall', M, y - 6 - 60, CW, 60, 'Overall comments', multiline=True)
        footer(c, band)
        c.showPage()
    c.save()
    return out


def make_single(band, skill, out=None):
    """One-page report for a single skill (Speaking, Reading or Listening)."""
    out = out or os.path.join(HERE, f'Linguaskill_Report_{skill}_{band}.pdf')
    c = canvas.Canvas(out, pagesize=A4, pageCompression=1)
    c.setTitle(f'Linguaskill report: {skill} ({BANDS[band]["label"]})')
    c.setAuthor('SMART ONLINE')
    c.setSubject(f'Editable Linguaskill {skill} assessment report with can-do descriptors')
    y = skill_page(c, band, skill, SKILL_COLOR[skill], 1, 1, True)
    label(c, M, y - 2, 'Overall comments')
    text_field(c, f'{band}_{skill}_overall', M, y - 6 - 60, CW, 60, f'{skill} overall comments', multiline=True)
    footer(c, band)
    c.showPage()
    c.save()
    return out


if __name__ == '__main__':
    import sys
    if len(sys.argv) > 1 and sys.argv[1] == '--check':      # python3 make_report.py --check <band> <writing|speaking> <out.pdf>
        print(make(sys.argv[2], out=sys.argv[4], only=sys.argv[3]))
    else:
        for b in BANDS:
            if b in ('A1', 'A2'):                      # lower levels: separate Writing and Speaking files only
                for skill in ('Writing', 'Speaking'):
                    print(make_single(b, skill))
                continue
            print(make(b))
            for skill in ('Speaking', 'Reading', 'Listening'):
                print(make_single(b, skill))
