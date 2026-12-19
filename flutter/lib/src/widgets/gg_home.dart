import 'package:flutter/material.dart';

import '../gg_tokens.dart';
import 'gg_button.dart';
import 'gg_icon.dart';

/// gullak-card: top card on Home with the total in the user's Gullak and the next step.
class GgGullakCard extends StatelessWidget {
  const GgGullakCard({super.key, required this.amount, required this.message, this.title = 'Your Gullak', this.actionLabel = 'Start a SIP', this.onAction, this.lang = GgLang.english});
  final String amount, message, title;
  final String? actionLabel;
  final VoidCallback? onAction;
  final GgLang lang;

  @override
  Widget build(BuildContext context) {
    final text = GgComponent.gullakCardText;
    return Container(
      padding: const EdgeInsets.all(GgComponent.gullakCardPadding),
      decoration: BoxDecoration(color: GgComponent.gullakCardBg, borderRadius: BorderRadius.circular(GgComponent.gullakCardRadius)),
      child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        Row(children: [
          GgIcon('piggy-bank', size: 20, color: text),
          const SizedBox(width: GgSemantic.spacing8),
          Text(title, style: GgTextStyles.captionC14Med(lang).copyWith(color: text)),
        ]),
        const SizedBox(height: GgComponent.gullakCardGap),
        Text(amount, style: GgTextStyles.displayD26Bold(lang).copyWith(color: text, fontFeatures: const [FontFeature.tabularFigures()])),
        const SizedBox(height: GgComponent.gullakCardGap),
        Text(message, style: GgTextStyles.captionC14Reg(lang).copyWith(color: text)),
        if (actionLabel != null) ...[
          const SizedBox(height: GgComponent.gullakCardGap),
          GgButton(variant: GgButtonVariant.secondary, label: actionLabel, onPressed: onAction, lang: lang),
        ],
      ]),
    );
  }
}

/// section-header: title of a Home section with an optional "See all" link.
class GgSectionHeader extends StatelessWidget {
  const GgSectionHeader({super.key, required this.title, this.actionLabel, this.onAction, this.lang = GgLang.english});
  final String title;
  final String? actionLabel;
  final VoidCallback? onAction;
  final GgLang lang;

  @override
  Widget build(BuildContext context) => ConstrainedBox(
        constraints: const BoxConstraints(minHeight: 32),
        child: Row(children: [
          Expanded(child: Semantics(header: true, child: Text(title, style: GgTextStyles.titleT18Semi(lang).copyWith(color: GgComponent.sectionHeaderTitle)))),
          if (actionLabel != null) ...[
            const SizedBox(width: GgComponent.sectionHeaderGap),
            GgButton(variant: GgButtonVariant.link, size: GgButtonSize.medium, label: actionLabel, onPressed: onAction, lang: lang),
          ],
        ]),
      );
}

/// goal-card: a saving goal the user can start a SIP for. The whole card is one tap target.
class GgGoalCard extends StatelessWidget {
  const GgGoalCard({super.key, required this.title, this.meta = 'From ₹100 a month', this.icon = 'goal', this.actionLabel = 'Start SIP', required this.onTap, this.lang = GgLang.english});
  final String title, meta, icon, actionLabel;
  final VoidCallback onTap;
  final GgLang lang;

  @override
  Widget build(BuildContext context) => Semantics(
        button: true,
        child: GestureDetector(
          onTap: onTap,
          child: Container(
            width: 156,
            padding: const EdgeInsets.all(GgComponent.goalCardPadding),
            decoration: BoxDecoration(
              color: GgComponent.goalCardBg,
              borderRadius: BorderRadius.circular(GgComponent.goalCardRadius),
              border: Border.all(color: GgComponent.goalCardBorder, width: 1),
            ),
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Container(
                width: 40,
                height: 40,
                alignment: Alignment.center,
                decoration: const BoxDecoration(color: GgComponent.goalCardIconBg, shape: BoxShape.circle),
                child: GgIcon(icon, size: 20, color: GgComponent.goalCardIcon),
              ),
              const SizedBox(height: GgComponent.goalCardGap),
              Text(title, style: GgTextStyles.bodyB16Semi(lang).copyWith(color: GgComponent.goalCardTitle)),
              const SizedBox(height: GgComponent.goalCardGap),
              Text(meta, style: GgTextStyles.captionC14Reg(lang).copyWith(color: GgComponent.goalCardMeta)),
              const SizedBox(height: GgComponent.goalCardGap),
              Row(mainAxisSize: MainAxisSize.min, children: [
                Text(actionLabel, style: GgTextStyles.captionC14Semi(lang).copyWith(color: GgComponent.goalCardAction)),
                const SizedBox(width: GgSemantic.spacing4),
                const GgIcon('chevron-right', size: 16, color: GgComponent.goalCardAction),
              ]),
            ]),
          ),
        ),
      );
}

/// idea-tile: round shortcut into a fund category.
class GgIdeaTile extends StatelessWidget {
  const GgIdeaTile({super.key, required this.label, this.icon = 'invest', required this.onTap, this.lang = GgLang.english});
  final String label, icon;
  final VoidCallback onTap;
  final GgLang lang;

  @override
  Widget build(BuildContext context) => Semantics(
        button: true,
        child: GestureDetector(
          onTap: onTap,
          child: SizedBox(
            width: 76,
            child: Column(children: [
              Container(
                width: 52,
                height: 52,
                alignment: Alignment.center,
                decoration: BoxDecoration(color: GgComponent.ideaTileIconBg, borderRadius: BorderRadius.circular(GgComponent.ideaTileRadius)),
                child: GgIcon(icon, size: 24, color: GgComponent.ideaTileIcon),
              ),
              const SizedBox(height: GgComponent.ideaTileGap),
              Text(label, textAlign: TextAlign.center, style: GgTextStyles.captionC14Med(lang).copyWith(color: GgComponent.ideaTileLabel)),
            ]),
          ),
        ),
      );
}

/// fund-row: one fund in a list: initials, name, category and minimum, past returns.
class GgFundRow extends StatelessWidget {
  const GgFundRow({super.key, required this.name, required this.initials, required this.meta, required this.returns, this.returnsLabel = '3Y returns', required this.onTap, this.lang = GgLang.english});
  final String name, initials, meta, returns, returnsLabel;
  final VoidCallback onTap;
  final GgLang lang;

  @override
  Widget build(BuildContext context) {
    final metaStyle = GgTextStyles.captionC14Reg(lang).copyWith(color: GgComponent.fundRowMeta);
    return Semantics(
      button: true,
      child: InkWell(
        onTap: onTap,
        child: Container(
          padding: const EdgeInsets.symmetric(vertical: GgComponent.fundRowPaddingY),
          decoration: const BoxDecoration(border: Border(bottom: BorderSide(color: GgComponent.fundRowDivider, width: 1))),
          child: Row(children: [
            ExcludeSemantics(
              child: Container(
                width: 40,
                height: 40,
                alignment: Alignment.center,
                decoration: const BoxDecoration(color: GgComponent.fundRowLogoBg, shape: BoxShape.circle),
                child: Text(initials, style: GgTextStyles.captionC14Semi(lang).copyWith(color: GgComponent.fundRowLogoText)),
              ),
            ),
            const SizedBox(width: GgComponent.fundRowGap),
            Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text(name, maxLines: 1, overflow: TextOverflow.ellipsis, style: GgTextStyles.bodyB16Med(lang).copyWith(color: GgComponent.fundRowName)),
                const SizedBox(height: GgSemantic.spacing2),
                Text(meta, style: metaStyle),
              ]),
            ),
            const SizedBox(width: GgComponent.fundRowGap),
            Column(crossAxisAlignment: CrossAxisAlignment.end, children: [
              Text(returns, style: GgTextStyles.bodyB16Semi(lang).copyWith(color: GgComponent.fundRowReturnPositive, fontFeatures: const [FontFeature.tabularFigures()])),
              const SizedBox(height: GgSemantic.spacing2),
              Text(returnsLabel, style: metaStyle),
            ]),
          ]),
        ),
      ),
    );
  }
}

/// trust-note: short reassurance line about where the money goes.
class GgTrustNote extends StatelessWidget {
  const GgTrustNote({super.key, required this.text, this.icon = 'shield', this.lang = GgLang.english});
  final String text, icon;
  final GgLang lang;

  @override
  Widget build(BuildContext context) => Container(
        padding: const EdgeInsets.all(GgComponent.trustNotePadding),
        decoration: BoxDecoration(color: GgComponent.trustNoteBg, borderRadius: BorderRadius.circular(GgComponent.trustNoteRadius)),
        child: Row(children: [
          GgIcon(icon, size: 20, color: GgComponent.trustNoteIcon),
          const SizedBox(width: GgComponent.trustNoteGap),
          Expanded(child: Text(text, style: GgTextStyles.captionC14Reg(lang).copyWith(color: GgComponent.trustNoteText))),
        ]),
      );
}

/// One bottom-nav tab.
class GgNavTab {
  const GgNavTab(this.id, this.label, this.icon);
  final String id, label, icon;
}

const ggDefaultTabs = [
  GgNavTab('home', 'Home', 'home'),
  GgNavTab('explore', 'Explore', 'explore'),
  GgNavTab('sips', 'My SIPs', 'calendar-check'),
  GgNavTab('profile', 'Profile', 'user'),
];

/// bottom-nav: app tabs. The active nav-item shows the pill indicator and brand colours.
class GgBottomNav extends StatelessWidget {
  const GgBottomNav({super.key, required this.active, required this.onChanged, this.tabs = ggDefaultTabs, this.lang = GgLang.english});
  final String active;
  final ValueChanged<String> onChanged;
  final List<GgNavTab> tabs;
  final GgLang lang;

  @override
  Widget build(BuildContext context) => Container(
        padding: const EdgeInsets.fromLTRB(GgSemantic.padding4, GgSemantic.padding12, GgSemantic.padding4, GgSemantic.padding8),
        decoration: const BoxDecoration(
          color: GgComponent.bottomNavBg,
          border: Border(top: BorderSide(color: GgComponent.bottomNavBorder, width: 1)),
        ),
        child: Row(mainAxisAlignment: MainAxisAlignment.spaceAround, children: [
          for (final t in tabs) _NavItem(tab: t, active: t.id == active, onTap: () => onChanged(t.id), lang: lang),
        ]),
      );
}

class _NavItem extends StatelessWidget {
  const _NavItem({required this.tab, required this.active, required this.onTap, required this.lang});
  final GgNavTab tab;
  final bool active;
  final VoidCallback onTap;
  final GgLang lang;

  @override
  Widget build(BuildContext context) => Semantics(
        button: true,
        selected: active,
        label: tab.label,
        excludeSemantics: true,
        child: GestureDetector(
          onTap: onTap,
          behavior: HitTestBehavior.opaque,
          child: SizedBox(
            width: 72,
            child: Column(mainAxisSize: MainAxisSize.min, children: [
              AnimatedContainer(
                duration: const Duration(milliseconds: 150),
                width: 56,
                height: 32,
                alignment: Alignment.center,
                decoration: BoxDecoration(
                  color: active ? GgComponent.bottomNavItemIndicator : null,
                  borderRadius: BorderRadius.circular(GgSemantic.radius9999),
                ),
                child: GgIcon(tab.icon, size: 24, color: active ? GgComponent.bottomNavItemIconActive : GgComponent.bottomNavItemIconDefault),
              ),
              const SizedBox(height: GgSemantic.spacing4),
              Text(tab.label, style: GgTextStyles.captionC14Med(lang).copyWith(color: active ? GgComponent.bottomNavItemTextActive : GgComponent.bottomNavItemTextDefault)),
            ]),
          ),
        ),
      );
}
