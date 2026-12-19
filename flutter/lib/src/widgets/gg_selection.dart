import 'package:flutter/material.dart';

import '../gg_tokens.dart';
import 'gg_icon.dart';

/// checkbox: 20px box in a 48 tall row. Use for consent lines ("I agree to the terms").
class GgCheckbox extends StatelessWidget {
  const GgCheckbox({super.key, required this.value, required this.onChanged, required this.label, this.error, this.lang = GgLang.english});
  final bool value;

  /// Pass null to disable.
  final ValueChanged<bool>? onChanged;
  final String label;
  final String? error;
  final GgLang lang;

  @override
  Widget build(BuildContext context) {
    final on = onChanged != null;
    final bg = !on ? GgComponent.checkboxBoxBgDisabled : value ? GgComponent.checkboxBoxBgChecked : GgComponent.checkboxBoxBgDefault;
    final border = !on
        ? GgComponent.checkboxBoxBorderDisabled
        : value
            ? GgComponent.checkboxBoxBorderChecked
            : error != null
                ? GgComponent.checkboxBoxBorderError
                : GgComponent.checkboxBoxBorderDefault;
    return Semantics(
      checked: value,
      enabled: on,
      label: label,
      excludeSemantics: true,
      child: InkWell(
        onTap: on ? () => onChanged!(!value) : null,
        child: Padding(
          padding: const EdgeInsets.symmetric(vertical: GgComponent.checkboxPaddingY),
          child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Container(
              width: 20,
              height: 20,
              margin: const EdgeInsets.only(top: 2),
              decoration: BoxDecoration(
                color: bg,
                borderRadius: BorderRadius.circular(GgComponent.checkboxBoxRadius),
                border: Border.all(color: border, width: GgComponent.checkboxBoxBorderWidth),
              ),
              child: value ? GgIcon('check', size: 16, color: on ? GgComponent.checkboxCheck : GgComponent.checkboxCheckDisabled) : null,
            ),
            const SizedBox(width: GgComponent.checkboxGap),
            Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text(label, style: GgTextStyles.bodyB16Reg(lang).copyWith(color: on ? GgComponent.checkboxLabelText : GgComponent.checkboxLabelDisabled)),
                if (error != null) ...[
                  const SizedBox(height: GgComponent.checkboxTextGap),
                  Text(error!, style: GgTextStyles.captionC14Reg(lang).copyWith(color: GgComponent.checkboxHelperError)),
                ],
              ]),
            ),
          ]),
        ),
      ),
    );
  }
}

/// _radio: supporting ring + dot. Only used inside [GgRadioOption].
class _Radio extends StatelessWidget {
  const _Radio({required this.selected});
  final bool selected;
  @override
  Widget build(BuildContext context) => Container(
        width: 20,
        height: 20,
        alignment: Alignment.center,
        decoration: BoxDecoration(
          shape: BoxShape.circle,
          border: Border.all(color: selected ? GgComponent.radioRingSelected : GgComponent.radioRingDefault, width: GgComponent.radioRingBorderWidth),
        ),
        child: selected ? Container(width: 10, height: 10, decoration: const BoxDecoration(shape: BoxShape.circle, color: GgComponent.radioDotSelected)) : null,
      );
}

/// radio-option: a full-width selectable row. Group several with the same [groupValue].
class GgRadioOption<T> extends StatelessWidget {
  const GgRadioOption({super.key, required this.value, required this.groupValue, required this.onChanged, required this.label, this.lang = GgLang.english});
  final T value;
  final T? groupValue;
  final ValueChanged<T> onChanged;
  final String label;
  final GgLang lang;

  @override
  Widget build(BuildContext context) {
    final selected = value == groupValue;
    return Semantics(
      inMutuallyExclusiveGroup: true,
      checked: selected,
      label: label,
      excludeSemantics: true,
      child: GestureDetector(
        onTap: () => onChanged(value),
        child: Container(
          constraints: const BoxConstraints(minHeight: 48),
          padding: const EdgeInsets.symmetric(horizontal: GgComponent.radioOptionPaddingX, vertical: GgComponent.radioOptionPaddingY),
          decoration: BoxDecoration(
            color: selected ? GgComponent.radioOptionBgSelected : GgComponent.radioOptionBgDefault,
            borderRadius: BorderRadius.circular(GgComponent.radioOptionRadius),
            border: Border.all(
              color: selected ? GgComponent.radioOptionBorderSelected : GgComponent.radioOptionBorderDefault,
              width: selected ? GgComponent.radioOptionBorderWidthSelected : GgComponent.radioOptionBorderWidthDefault,
            ),
          ),
          child: Row(children: [
            _Radio(selected: selected),
            const SizedBox(width: GgComponent.radioOptionGap),
            Expanded(child: Text(label, style: GgTextStyles.captionC14Semi(lang).copyWith(color: GgComponent.radioOptionTextDefault))),
          ]),
        ),
      ),
    );
  }
}

/// One app language. [native] is the name in its own script.
class GgLanguage {
  const GgLanguage(this.code, this.native, this.english, this.lang);
  final String code, native, english;
  final GgLang lang;
}

const ggLanguages = [
  GgLanguage('en', 'English', '', GgLang.english),
  GgLanguage('hi', 'हिंदी', 'Hindi', GgLang.hindi),
  GgLanguage('mr', 'मराठी', 'Marathi', GgLang.marathi),
];

/// language-dropdown: globe trigger with the current language; the menu lists each language in its own script.
class GgLanguageDropdown extends StatelessWidget {
  const GgLanguageDropdown({super.key, required this.value, required this.onChanged, this.languages = ggLanguages});
  final String value;
  final ValueChanged<String> onChanged;
  final List<GgLanguage> languages;

  Widget _name(GgLanguage l, {bool withEnglish = true}) => Text.rich(TextSpan(children: [
        TextSpan(text: l.native, style: GgTextStyles.captionC14Semi(l.lang).copyWith(color: GgComponent.languageDropdownTextPrimary)),
        if (withEnglish && l.english.isNotEmpty)
          TextSpan(text: '  ${l.english}', style: GgTextStyles.captionC14Reg().copyWith(color: GgComponent.languageDropdownTextSecondary)),
      ]));

  @override
  Widget build(BuildContext context) {
    final current = languages.firstWhere((l) => l.code == value, orElse: () => languages.first);
    return PopupMenuButton<String>(
      tooltip: 'Change language',
      initialValue: value,
      onSelected: onChanged,
      position: PopupMenuPosition.under,
      constraints: const BoxConstraints.tightFor(width: 200),
      color: GgComponent.languageDropdownMenuBg,
      elevation: 0,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(GgComponent.languageDropdownMenuRadius),
        side: const BorderSide(color: GgComponent.languageDropdownMenuBorder, width: 1),
      ),
      itemBuilder: (_) => [
        for (final l in languages)
          PopupMenuItem(
            value: l.code,
            height: 48,
            padding: EdgeInsets.zero,
            child: Container(
              height: 48,
              color: l.code == value ? GgComponent.languageDropdownItemBgSelected : null,
              padding: const EdgeInsets.symmetric(horizontal: GgComponent.languageDropdownItemPaddingX),
              child: Row(children: [
                Expanded(child: _name(l)),
                if (l.code == value) const GgIcon('check', size: 20, color: GgComponent.languageDropdownIcon),
              ]),
            ),
          ),
      ],
      child: Container(
        height: 48,
        padding: const EdgeInsets.symmetric(horizontal: GgComponent.languageDropdownTriggerPaddingX),
        decoration: BoxDecoration(
          color: GgComponent.languageDropdownTriggerBg,
          borderRadius: BorderRadius.circular(GgComponent.languageDropdownRadius),
          border: Border.all(color: GgComponent.languageDropdownTriggerBorderDefault, width: GgComponent.languageDropdownTriggerBorderWidthDefault),
        ),
        child: Row(mainAxisSize: MainAxisSize.min, children: [
          const GgIcon('language', size: 20, color: GgComponent.languageDropdownIcon),
          const SizedBox(width: GgComponent.languageDropdownTriggerGap),
          _name(current, withEnglish: false),
          const SizedBox(width: GgComponent.languageDropdownTriggerGap),
          const GgIcon('chevron-down', size: 20, color: GgComponent.languageDropdownIcon),
        ]),
      ),
    );
  }
}
