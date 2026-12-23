/* 卒業年度（文字列）を確かめ、並べ替えと絞り込みに使う数値の列にも同じ年度を入れる */
var AlumniForm = window.AlumniForm || {};
(function () {
    'use strict';
    const toYear = function (text) {
        const s = (text || '').normalize('NFKC').trim();
        return /^(19|20)\d{2}$/.test(s) ? Number(s) : null;
    };
    const sync = function (formContext) {
        const text = formContext.getAttribute('ya_graduationyear');
        const number = formContext.getAttribute('ya_graduationyearnumber');
        const year = toYear(text.getValue());
        if (year !== null && text.getValue() !== String(year)) { text.setValue(String(year)); }
        if (number.getValue() !== year) { number.setValue(year); }
        const control = formContext.getControl('ya_graduationyear');
        control.clearNotification('year');
        if (text.getValue() && year === null) { control.setNotification('卒業年度は、西暦 4 桁の数字で入力してください。', 'year'); }
    };
    const onYearChange = function (executionContext) { sync(executionContext.getFormContext()); };
    this.onLoad = function (executionContext) {
        const formContext = executionContext.getFormContext();
        const text = formContext.getAttribute('ya_graduationyear');
        text.removeOnChange(onYearChange);
        text.addOnChange(onYearChange);
        // 1.0.0.0 で登録した行には数値が無い。編集できるときだけ補う
        if (formContext.ui.getFormType() === 2 && toYear(text.getValue()) !== null) { sync(formContext); }
    };
    this.toYear = toYear;
}).call(AlumniForm);
